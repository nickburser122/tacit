package app.tacit.core

import org.junit.Assert.assertEquals
import org.junit.Test

class MatchSpansTest {

    @Test
    fun prefersTheStartOfAWord() {
        assertEquals(listOf(5 until 7), MatchSpans.of("Zoom Maps", "ma"))
    }

    @Test
    fun marksEveryTypedWordInAnyOrder() {
        assertEquals(listOf(0 until 3, 6 until 9), MatchSpans.of("Asmaa Gouda", "gou asm"))
    }

    @Test
    fun fallsBackToTheMiddleOfAWordAndIgnoresMisses() {
        assertEquals(listOf(3 until 6), MatchSpans.of("BlueTooth", "eto"))
        assertEquals(emptyList<IntRange>(), MatchSpans.of("Camera", "xyz"))
    }
}
