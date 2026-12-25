package app.tacit

import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import app.tacit.system.AppIcon
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class AppIconTest {

    private val context = InstrumentationRegistry.getInstrumentation().targetContext

    private fun entry() = context.packageManager.getLaunchIntentForPackage(context.packageName)?.component?.className

    @After
    fun restore() = AppIcon.select(context, AppIcon.CLASSIC)

    @Test
    fun theDrawerEntryFollowsTheChosenIcon() {
        assertEquals("app.tacit.LauncherClassic", entry())
        AppIcon.select(context, AppIcon.BLOCK)
        assertEquals(AppIcon.BLOCK, AppIcon.current(context))
        assertEquals("app.tacit.LauncherBlock", entry())
        AppIcon.select(context, AppIcon.CLASSIC)
        assertEquals("app.tacit.LauncherClassic", entry())
    }
}
