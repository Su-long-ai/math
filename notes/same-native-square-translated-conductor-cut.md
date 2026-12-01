# Translated conductors at the same-native-square fourth scale

This is a separate arithmetic cut for the genuine
[eight-root same-native glue](same-native-prime-shared-anchor-fourth-surplus.md).
It applies to a supplied independent translated conductor.
The actual shared erased score on its own does not
supply a conductor residue for the four output chords.

Let \(M\asymp n^2,\ r\asymp Q=n^{1/2+\beta}\), where the
native \(r^2\) genuinely divides every chord's nonzero
ordinary length. Let \(f\) be a fixed integral cubic with
\(\Delta=4B^2-12AC\ne0\) as in the
[translated conductor estimate](noncritical-cubic-large-score-conductor-fourth.md).
In the bank at each \(r\), independently of all real
phases and unknown chords, supply any \(d,v_0\) with
\((d,r)=1,\ d\ge n^{8/5}\).
An arbitrary true weighted chord bank \(G_r\) in the
class \(f(x)-f(y)\equiv v_0\bmod d\), excluding zero
score and with weights in \([0,1]\), satisfies
\[
                              \sum_r\|G_r\|_4^4
                                       \ll M^\eta Q n^3 . \tag{1}
\]
No own row cap is used, and the phase norms concern
actual scalar integer equality.

Indeed the earlier proof works with native gap pitch
\(r^2\) in place of \(q\), because it only used the
independent root and length residue modulo that pitch.
Set \(s=c\rho\) as in that proof, and use the full
set size \(n\) instead of the own row cap. Thus at
fixed \((c,\rho)\), the actual lengths and centers
are bounded by
\[
 N\ll M^\eta(1+M/(r^2s)),\qquad
 K\ll M^\eta(1+Ms/d),\qquad
 W\ll M^\eta n(1+M\sqrt s/(r^2 d^{3/4})).
\]
The available fourth bounds are \(M^\eta W^3\) and
\(M^\eta N^2 K W\). Since \(r^2\gg n\), it suffices
to use \(n\) instead of \(r^2\) on all three right
sides, even when \(\beta>0\).
For \(s\le n^{2/5}\) the resulting mate count is
\(W\ll M^\eta n\), and the first fourth suffices.
For \(s\ge n^{2/5}\) and nontrivial ranges on both axes,
use \(N^2 K\ll M^\eta M^3/(n^2 d s)\) and the
weaker \(W\ll M^\eta n(1+M\sqrt s/(n(n^{8/5})^{3/4}))\).
Here the substituted ratio dominates one. Their
product is at most
\[
       M^\eta\frac{M^4 n}{n^3(n^{8/5})^{7/4}\sqrt s}
                         \ll M^\eta n^3 .
\]
If \(N\) is divisor-size, the fixed-length norm gives
\(M^\eta n^2\). If \(K\) is divisor-size, the actual
mass is at most \(M^\eta N\) and \(N^3\) suffices in
this high-\(s\) sector. Minkowski over the divisor
pieces proves the bound for each \(r\), hence (1).

Thus for four actual signed roles of this shape,
even with independently supplied \(d,v_0\) per role,
the exact mixed fourth count is below the actual
glued lower \(M^{-\eta}n^{4+2\varepsilon}/(QJ)\)
whenever \(\log_n J+2\beta<2\varepsilon\) with a
fixed margin. If only one role is marked, Hölder
instead compares to the genuine unrestricted other
three fourth norms; (1) by itself then gives no
absolute bound on the whole glued sector.
The labels \(p\) of genuine glued outputs attach
at divisor cost only after recovering the erased
actual nonzero owner score as in the gluing proof.

At the level of one real owner \((x,u)\) of a source
record, write \(\Delta_0=x-u\), \(C=c+\Delta_0\) and
\(a=(c-u)/r^2\). The exact half-open equality gives
\[
   \frac{f(v)-f(d)}{r^2}
     =\frac{f(y)-f(C)}{r^2}+3\Delta_0 a(c+x)
\]
for a monic depressed cubic. Thus a large real owner
gap \(\Delta_0\) only shows that the normalized true
native score and the normalized *virtual shifted*
chord score share a residue modulo \(\Delta_0\).
That common residue can vary with the chord and is
not a supplied single class for the four actual
output roles. No generic same-native upper follows.
