package expo.modules.usagestats

import android.app.AppOpsManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.usage.UsageEvents
import android.app.usage.UsageStatsManager
import android.content.Context
import android.content.Intent
import android.os.Build
import android.provider.Settings
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.records.Field
import expo.modules.kotlin.records.Record

/** O aviso fixo com o nível do copo. `endsAt` (horário) liga a contagem regressiva do copo em andamento. */
class CupNotice : Record {
  @Field var channelName: String = ""
  @Field var title: String = ""
  @Field var body: String = ""
  @Field var progress: Int = 0
  @Field var endsAt: Double = 0.0
}

/**
 * Lê do sistema os eventos de tela (ligou, apagou, bloqueou, desbloqueou) e mostra o aviso fixo do copo.
 * A conta de tempo de tela, desbloqueios e tempo offline fica no JavaScript (src/lib/screenEvents.ts), que tem testes.
 * Os eventos ficam no aparelho.
 */
class UsageStatsModule : Module() {
  private fun hasPermission(context: Context): Boolean {
    val appOps = context.getSystemService(Context.APP_OPS_SERVICE) as AppOpsManager
    val mode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
      appOps.unsafeCheckOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, android.os.Process.myUid(), context.packageName)
    } else {
      @Suppress("DEPRECATION")
      appOps.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, android.os.Process.myUid(), context.packageName)
    }
    return mode == AppOpsManager.MODE_ALLOWED
  }

  override fun definition() = ModuleDefinition {
    Name("UsageStats")

    Function("hasUsageStatsPermission") {
      val context = appContext.reactContext ?: return@Function false
      hasPermission(context)
    }

    Function("requestUsageStatsPermission") {
      val context = appContext.reactContext ?: return@Function null
      val intent = Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS).apply {
        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
      }
      context.startActivity(intent)
      null
    }

    // Eventos de tela desde `since`, em ordem. O Android guarda poucos dias deles.
    Function("getScreenEvents") { since: Double ->
      val result = mutableListOf<Map<String, Any>>()
      val context = appContext.reactContext ?: return@Function result
      if (!hasPermission(context)) return@Function result

      val manager = context.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
      val events = manager.queryEvents(since.toLong(), System.currentTimeMillis())
      val event = UsageEvents.Event()
      while (events.hasNextEvent()) {
        events.getNextEvent(event)
        when (event.eventType) {
          UsageEvents.Event.SCREEN_INTERACTIVE,
          UsageEvents.Event.SCREEN_NON_INTERACTIVE,
          UsageEvents.Event.KEYGUARD_SHOWN,
          UsageEvents.Event.KEYGUARD_HIDDEN,
          UsageEvents.Event.DEVICE_SHUTDOWN,
          UsageEvents.Event.DEVICE_STARTUP ->
            result.add(mapOf("t" to event.timeStamp.toDouble(), "k" to event.eventType))
        }
      }
      result
    }

    Function("showCupNotification") { notice: CupNotice ->
      val context = appContext.reactContext ?: return@Function false
      show(context, notice)
    }

    Function("hideCupNotification") {
      val context = appContext.reactContext ?: return@Function null
      NotificationManagerCompat.from(context).cancel(NOTIFICATION_ID)
      null
    }
  }

  private fun show(context: Context, notice: CupNotice): Boolean {
    val manager = NotificationManagerCompat.from(context)
    if (!manager.areNotificationsEnabled()) return false
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      val channel = NotificationChannel(CHANNEL, notice.channelName, NotificationManager.IMPORTANCE_LOW)
      channel.setShowBadge(false)
      manager.createNotificationChannel(channel)
    }
    val builder = NotificationCompat.Builder(context, CHANNEL)
      .setSmallIcon(R.drawable.ic_stat_cup)
      .setColor(0xFFB8782E.toInt())
      .setContentTitle(notice.title)
      .setContentText(notice.body)
      .setStyle(NotificationCompat.BigTextStyle().bigText(notice.body))
      .setProgress(100, notice.progress.coerceIn(0, 100), false)
      .setOngoing(true)
      .setOnlyAlertOnce(true)
      .setSilent(true)
      .setShowWhen(false)
      .setCategory(NotificationCompat.CATEGORY_STATUS)

    val endsAt = notice.endsAt.toLong()
    val left = endsAt - System.currentTimeMillis()
    if (left > 0) {
      builder.setShowWhen(true).setWhen(endsAt).setUsesChronometer(true).setChronometerCountDown(true).setTimeoutAfter(left)
    }
    context.packageManager.getLaunchIntentForPackage(context.packageName)?.let {
      builder.setContentIntent(PendingIntent.getActivity(context, 0, it, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE))
    }
    return try {
      manager.notify(NOTIFICATION_ID, builder.build())
      true
    } catch (e: SecurityException) {
      false
    }
  }

  private companion object {
    const val CHANNEL = "cup-level"
    const val NOTIFICATION_ID = 48120
  }
}
