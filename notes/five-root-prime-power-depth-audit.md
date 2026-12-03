# Five-root prime-power depth audit: phase depth is not raw root depth

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** obstruction audit.  Existing \(q^3/q^4\) phase and score-depth tools do not secretly provide the physical raw modulus needed by the five-root CRT terminal.

A tempting alternative to the two-prime-square supplier is to use one
root-scale prime \(q\asymp n^{1/2+\beta}\) at deeper power.  Since
\(M\asymp n^2\),

\[
 q^4\asymp n^{2+4\beta}>M,
\]

so a genuine positive-to-negative matching modulo \(q^4\) on one target
quartet would force its ordinary raw defect to vanish immediately.  This
note checks whether any existing depth-three/four machinery already
supplies such a physical matching.  It does not.

## 1. What the five-root terminal actually needs from one prime power

For a target quartet
\[
                     (a,d;b,c)
\]
a perfect matching modulo \(q^e\) gives
\[
                     h=a+d-b-c\equiv0\pmod{q^e}.            \tag{1}
\]
If
\[
                     q^e>4M,                               \tag{2}
\]
then \(h=0\) exactly, and at fixed nonzero cubic scalar \(t\) the
factorization
\[
                     t=3(b+c)(a-b)(a-c)                    \tag{3}
\]
leaves only \(M^{o(1)}\) completions per five-root seed.

Thus one deep prime can replace several independent primes, but only if
the depth is **physical root matching depth**.  A congruence for cubic
scores, normalized score digits, Fourier phases, or Hensel uniqueness of
a value residue does not imply (1).

## 2. The large-q fourth-digit construction has only depth-one physical gaps

\`notes/large-q-weighted-phase-ceiling.md\` constructs genuine long
\(q\)-edges at a root-scale prime and controls coherent modes as deep as
frequencies
\[
                     \alpha=c/q^4+\xi .
\]
The selected roots are defined by a compressed cubic digit
\[
 {f(x)-f(r)\over q}\pmod{q^3},
\]
and \(q^4>M\) makes each full value residue identify at most one physical
root.

Nevertheless the actual long edges themselves are explicitly retained with
\[
                     q\parallel x-y,                        \tag{4}
\]
after deleting depth-two mates.  The \(q^4\) is a denominator in the
**score phase**, not a modulus dividing the physical root gap.  Hence this
construction contributes no \(q^4\)-factor to the ordinary raw defect.

The same distinction is present in the positive modular cycle count:
score-zero modulo \(p q^k\) is not a positive/negative root matching
modulo \(q^k\).

## 3. Critical-stride depth five/six is also normalized-score depth

\`notes/critical-stride-hensel-depth-barrier.md\` gives an even sharper
warning.  Its actual roots satisfy

\[
                     p\parallel x-y
\]
for every true nonzero \(p\)-stride, while the normalized score
\[
              {x^3-y^3\over p}
\]
has highly concentrated congruence energy modulo \(p^5\) and \(p^6\).

Thus a system can have very deep **normalized cubic-score** correlation
while the physical ordinary gap has exactly one \(p\)-adic digit.
Treating score depth \(p^6\) as raw ordinary CRT depth would be wrong by
five powers of \(p\).

## 4. Existing root-scale depth-two structure does not automatically promote

The explicit critical-height fixture
\`notes/actual-depth-two-hexagon-fixed-five.md\` is a direct obstruction
to deterministic promotion.

For growing \(q\asymp n^{1/2+\beta}\) it gives six actual distinct positive
roots whose three native contacts have

\[
             v_q(x_i-y_i)=2,
\qquad
             v_q(P(x_i)-P(y_i))=2,                          \tag{5}
\]
with regular distinct derivative rows.  Their whole ordinary and signed
quadratic totals are also nonzero of **exact** \(q\)-depth two outside a
fixed finite set.

Therefore the genuine depth-two hexagon hypotheses do not imply a third
ordinary/root digit, even with exact cubic score zero and all the regular
derivative structure.  Any \(q^3\) or \(q^4\) raw supplier at root scale
needs genuinely new input.

This is consistent with
\`stationary-integral-grid-lines-and-carry.md\`: subtracting two exact
stationary levels leaves an explicit nonzero coarse carry at the next
digit, and a finite real fixture shows that deterministic square promotion
fails.

## 5. There is a real depth-three endpoint theorem, but at a mesoscopic prime

\`notes/support-common-prime-and-depth-three-endpoint-matches.md\` does
supply actual matched endpoint gaps modulo \(q^3\).  Its parameters are

\[
             p\asymp n,\qquad
             q\asymp n^\lambda,\qquad
             \lambda=\delta/20.                             \tag{6}
\]

The physical \(q^3\)-depth is genuine.  But at critical height its size is

\[
             q^3=n^{3\delta/20}\ll M=n^2.                   \tag{7}
\]

Even multiplying by a root-scale \(p\asymp n\) would only reach
\(n^{1+3\delta/20}\), and the theorem's \(p\)-mark is primarily a
score/own-row structure rather than a second ordinary root matching
available for free.  So this result is a useful deep **incremental**
supplier, not a critical five-root terminal by itself.

## 6. Prime-power injectivity is not prime-power contact

\`notes/prime-power-injective-root-lifts.md\` shows that at suitable
large primes one can make the actual root set injective modulo \(p^t\).
This is valuable for decoding once a residue is known.

But injectivity modulo \(p^t\) does not assert that two opposite target
roots are congruent modulo \(p^t\).  In fact the same note constructs
rows with excellent \(p^2\)-injectivity and heavily compressed normalized
chord digits.  So injective lifting cannot be counted as raw modulus depth
without an actual matching.

## 7. Supplier verdict by depth type

| existing depth | physically divides root gap? | scale | five-root raw use |
|---|---|---:|---|
| nearby \(q^2\) rich contacts | yes | \(q^2\asymp n^{1+2\beta}\) | real but one square is below \(M\) |
| two nearby squares \(q^2s^2\) | yes if same target matching is proved | \(>M\) | decisive; current P0 coverage gap |
| root-scale fourth score digit | no | score phase \(q^4\) | cannot enter raw CRT |
| critical-stride \(p^5/p^6\) normalized score | no | score depth | cannot enter raw CRT |
| mesoscopic \(q^3\) endpoint match | yes | \(n^{3\delta/20}\) | genuine but far too shallow |
| anchored depth-one \(pq\mid(h,D)\) | yes | \(<n^{1/2}\) under current extraction | legal raw supplier, too shallow |

## 8. Strongest surviving prime-power route

There are only two honest ways to make one-prime-power depth competitive
with the current double-square route.

1. **Root-scale physical promotion:** prove that a power-dense part of the
   original scalar residual carries a true target matching modulo
   \(q^e\), \(e\ge3\) or \(4\), at \(q\asymp n^{1/2+\beta}\), with enough
   depth to make \(q^e\ge M^{1-o(1)}\).
2. **Hybrid raw product:** combine a genuine root-scale \(q^2\) matching
   with another independently supplied raw factor on the same target so
   that their product exceeds \(M\).

Current phase/Hensel tools do not provide either conclusion.  The
double-nearby-square same-target matching remains the closest proved
critical-depth interface because its modulus \(q^2s^2\) is already large
enough and both factors are genuinely physical.
