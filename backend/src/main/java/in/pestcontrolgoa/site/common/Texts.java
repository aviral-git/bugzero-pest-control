package in.pestcontrolgoa.site.common;

/** Cleans what a visitor typed. */
public final class Texts {

    private Texts() {}

    /** Trims, removes null characters and cuts to a number of characters. Never returns null. */
    public static String cut(String s, int max) {
        if (s == null) return "";
        s = s.replace("\0", "").strip();
        return s.codePointCount(0, s.length()) <= max ? s : s.substring(0, s.offsetByCodePoints(0, max));
    }

    /** The same, on one line, so that nothing can be smuggled into a mail header. */
    public static String line(String s, int max) {
        return cut(s, max).replaceAll("[\\p{Cntrl}\\u2028\\u2029]+", " ").strip();
    }
}
