# B06: the high-valuation prime-square lane is sharply square-root sized

**Status: proved local theorem with matching construction.** For the pure cubic, the noncentral prime-square AP sector with a high-valuation quadratic target has \(O(\sqrt n)\) actual endpoints, and this exponent is attained. The complementary unit-target sector remains open at the \(O(n)\) scale.

## 1. Exact reduction

Take
\[
P(X)=X^3,\qquad q=n,\qquad x-y=nm,\qquad r=x+y.
\]
The exact identity is
\[
\boxed{\quad 4d(x,y)=m(3r^2+n^2m^2).\quad} \tag{1}
\]
For a supplied AP
\[
d=b+p^2j,\qquad 0\le j<n,
\]
equation (1) becomes
\[
4b+4p^2j=3mr^2+n^2m^3,
\]
so
\[
\boxed{\quad 3mr^2\equiv 4b-n^2m^3\pmod{p^2}.\quad} \tag{2}
\]
Assume \(p>4n\), \(p>3\), and \(|x|,|y|\le2n^2\). Then \(0<|m|\le4n<p\), so \(3m\) is a unit modulo \(p^2\).

Write
\[
C_m=4b-n^2m^3.
\]
There are three disjoint valuation cases:

- \(v_p(C_m)=0\): the square target in (2) is a unit; it has at most two roots modulo \(p^2\).
- \(v_p(C_m)=1\): there are no roots, since the valuation of \(3mr^2\) is either even or at least \(2\), never exactly \(1\).
- \(v_p(C_m)\ge2\): equation (2) forces \(p\mid r\). This is the high-valuation lane treated below.

For the unit case, if also \(p^2>8n^2\), the root box gives \(|r|\le4n^2<p^2/2\), so each of the two residue classes has at most one representative in the allowed \(r\)-range. Thus the unit lane contributes at most \(O(n)\) pairs after summing over \(m\). No saving for that lane is claimed here.

## 2. Uniform high-valuation upper bound

**Theorem.** Let \(n\ge2\), let \(p>4n\) be prime with \(p>3\), and let \(b\in\mathbb Z\). Among ordered non-diagonal pairs \((x,y)\) satisfying
\[
|x|,|y|\le2n^2,\qquad n\mid x-y,\qquad
d(x,y)\in b+p^2\{0,\ldots,n-1\},
\]
the number of pairs whose \(m=(x-y)/n\) satisfies
\[
p^2\mid 4b-n^2m^3
\]
is
\[
\boxed{\quad O(\sqrt n),\quad}
\]
with an absolute implied constant, uniformly in \(b,p,n\).

**Proof.**

First count the possible \(m\). Any such \(m\) is a nonzero integer with \(|m|\le4n<p\), and is a root modulo \(p^2\) of
\[
F(T)=4b-n^2T^3.
\]
At a root modulo \(p\), \(T\not\equiv0\pmod p\), since \(p\nmid n\) and a nonzero \(m\) in the stated range is not divisible by \(p\). Therefore
\[
F'(T)=-3n^2T^2\not\equiv0\pmod p.
\]
The cubic has at most three roots modulo \(p\), and each is a simple root with a unique lift modulo \(p^2\). Since \(|m|<p\), there are at most three possible signed integers \(m\).

For each such \(m\), the high-valuation condition and (2) imply \(p^2\mid3mr^2\), hence \(p\mid r\). The exact AP equation gives
\[
r^2=\frac{4b+4p^2j-n^2m^3}{3m},
\qquad 0\le j<n.
\]
As \(j\) varies, \(r^2\) lies in a real interval of length
\[
\Delta_m=\frac{4p^2(n-1)}{3|m|}.
\]
The inverse image of a real interval of length \(\Delta_m\) under \(r\mapsto r^2\) is contained in at most two intervals, each of length \(O(\sqrt{\Delta_m})\). Each interval contains
\[
O\!\left(1+\frac{\sqrt{\Delta_m}}p\right)
=O\!\left(1+\sqrt{\frac n{|m|}}\right)
=O(\sqrt n)
\]
multiples of \(p\). There are at most three \(m\)'s, and \((m,r)\) determines at most one ordered pair \((x,y)\). This proves the theorem.

The argument keeps the exact integer equation and the actual \(j\)-window; no replacement by the full residue class modulo \(p^2\) is made. Nonnegative endpoint weights bounded by one only decrease the count.

## 3. Matching noncentral construction

Take odd \(n\ge17\), and choose a prime
\[
n^{3/2}<p\le2n^{3/2},
\]
which exists by Bertrand's postulate. Then
\[
n^3<p^2\le4n^3,
\]
so the step \(s=p^2\) lies in the required large-step range \(n^{11/5}<s\lesssim n^4\), and \(p>4n\).

Set
\[
y_0=\frac{p-n}{2},\qquad x_0=y_0+n,\qquad
b=\frac{x_0^3-y_0^3}{n}.
\]
Then \(x_0-y_0=n\), \(x_0+y_0=p\), and
\[
4b=3p^2+n^2,\qquad 4b-n^2=3p^2.
\]
Let \(T\) be the largest integer with \(3T(T+1)\le n-1\). For \(0\le t\le T\), define
\[
y_t=y_0+pt,\qquad x_t=y_t+n.
\]
The endpoints are distinct, satisfy \(x_t-y_t=n\), and obey \(|x_t|,|y_t|\le2n^2\). Their exact scores are
\[
d_t=\frac{x_t^3-y_t^3}{n}
=\frac{3p^2(1+2t)^2+n^2}{4}
=b+3p^2t(t+1).
\]
Thus all \(T+1\asymp\sqrt n\) actual chords lie in the one length-\(n\), positive, noncentral AP
\[
b+p^2\{0,\ldots,n-1\}.
\]
They all lie in the high-valuation lane \(p^2\mid4b-n^2m^3\), with \(m=1\).

Consequently the high-valuation count is genuinely
\[
\boxed{\quad \Theta(\sqrt n)\quad}
\]
for this family of noncentral prime-square intervals. In particular, an \(o(\sqrt n)\) uniform bound for the entire high-valuation lane is impossible.

## 4. Mainline interface audit and remaining gap

The mainline AP fourth-cut note bounds the per-score lift multiplicity independently of \(J\) in its estimate for \(\|g_{\rm AP}\|_2^2\). That step is valid when \(g_{\rm AP}\) is the **deduplicated union** of the supplied AP conditions (each actual chord is counted once). It is not valid for a label-summed role without the overlap statistic from the cross-AP prime-step reuse note. This is an interface clarification, not a claim that the mainline union estimate fails.

The next mathematical target is the **unit-target lane** \(p\nmid C_m\) for noncentral prime-square steps. The valuation-one lane is empty, and the high-valuation lane is now sharply \(\Theta(\sqrt n)\); the unit lane still has the coarse \(O(n)\) bound. A strict saving there would improve the full prime-square AP theorem. Do not claim the full AP count is \(O(\sqrt n)\) until this unit lane is controlled.
