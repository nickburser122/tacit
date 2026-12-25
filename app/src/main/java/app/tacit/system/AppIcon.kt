package app.tacit.system

import android.content.ComponentName
import android.content.Context
import android.content.pm.PackageManager

object AppIcon {

    const val CLASSIC = "classic"
    const val BLOCK = "block"

    private const val CLASSIC_ALIAS = "app.tacit.LauncherClassic"
    private const val BLOCK_ALIAS = "app.tacit.LauncherBlock"

    fun current(context: Context): String {
        val state = context.packageManager.getComponentEnabledSetting(ComponentName(context, BLOCK_ALIAS))
        return if (state == PackageManager.COMPONENT_ENABLED_STATE_ENABLED) BLOCK else CLASSIC
    }

    fun select(context: Context, choice: String) {
        if (choice == current(context)) return
        val block = choice == BLOCK
        set(context, if (block) BLOCK_ALIAS else CLASSIC_ALIAS, true)
        set(context, if (block) CLASSIC_ALIAS else BLOCK_ALIAS, false)
    }

    private fun set(context: Context, alias: String, enabled: Boolean) {
        context.packageManager.setComponentEnabledSetting(
            ComponentName(context, alias),
            if (enabled) PackageManager.COMPONENT_ENABLED_STATE_ENABLED else PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
            PackageManager.DONT_KILL_APP
        )
    }
}
