# A01 × A04 checkpoint — commensurate good modulus cut to \(n^{4/3+o(1)}\)

**CLAIM — PROVED exponent cut; main theorem OPEN.**

After common-scale quotient pigeonholing,
\[
k_U(V)=D\ell,\qquad |\ell|=n^{o(1)},
\]
so for one fixed outer row all inner pair scores lie in an interval of width
\[
Y\ll D|\ell|P_0\le n^{4+o(1)}
\]
when \(D\le n^{2+o(1)}\).

If
\[
D_{\rm good}\ge n^{4/3+\varepsilon},
\]
then every fixed score/derivative packet lies in subpower many ordinary root
lanes of pitch
\[
q\ge\sqrt{D_{\rm good}}\ge n^{2/3+\varepsilon/2}.
\]

Trim pair-score residue classes of occupancy below \(n^{1-\theta}\); they
cost only \(n^{2-\theta}\) pairs.  There are only \(n^{\theta+o(1)}\)
remaining root lanes.

For one pair of such lanes, take
\[
X=n^2q^{-1/2}n^\eta.
\]
Above \(X\), adjacent lane roots have cubic score separation \(>n^{4+o(1)}\),
so for each second endpoint there is at most one first endpoint in the
allowed score interval.  Below \(X\), one lane has at most
\[
X/q\ll n^2q^{-3/2}
\le n^{1-3\varepsilon/4+o(1)}
\]
positions.

Thus one lane pair contributes \(n^{2-c\varepsilon}\) pairs, and summing the
\(n^{2\theta+o(1)}\) lane pairs remains \(n^{2-c'\varepsilon}\), contradicting
the \(n^{2-o(1)}\) rich fan.

Therefore in the moderate common-scale branch
\[
\boxed{D_{\rm good}\le n^{4/3+o(1)}}.
\]

**IMPACT.** Generic good-prime commensurability has lost another
\(n^{2/3}\) of modulus range.  Any common scale substantially above
\(n^{4/3}\) must increasingly come from the fixed bad-prime set.

**NEXT.** Attack the remaining
\[
n^{1-o(1)}\le D_{\rm good}\le n^{4/3+o(1)}
\]
range and the fixed-bad-prime high-power sector separately.

**FILES.**
- \`notes/a01-commensurate-score-band-lane-cut.md\`
