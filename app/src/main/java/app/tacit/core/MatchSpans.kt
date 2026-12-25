package app.tacit.core

object MatchSpans {

    fun of(label: String, query: String): List<IntRange> {
        val hits = BooleanArray(label.length)
        for (word in query.split(' ')) {
            if (word.isEmpty()) continue
            val at = wordStart(label, word).takeIf { it >= 0 } ?: label.indexOf(word, ignoreCase = true)
            if (at >= 0) hits.fill(true, at, at + word.length)
        }
        val ranges = ArrayList<IntRange>()
        var start = -1
        for (i in 0..label.length) {
            val hit = i < label.length && hits[i]
            if (hit && start < 0) start = i
            if (!hit && start >= 0) {
                ranges.add(start until i)
                start = -1
            }
        }
        return ranges
    }

    private fun wordStart(label: String, word: String): Int {
        var at = label.indexOf(word, ignoreCase = true)
        while (at >= 0) {
            if (at == 0 || !label[at - 1].isLetterOrDigit()) return at
            at = label.indexOf(word, at + 1, ignoreCase = true)
        }
        return -1
    }
}
