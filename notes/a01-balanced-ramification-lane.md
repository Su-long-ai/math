# A01 × A04 — dense good-prime commensurate lanes force balanced half-depth ramification

Status: **PROVED refinement.**  This strengthens
\`a01-derivative-refined-quotient-lane.md\`.

Keep the A04 commensurate quotient modulus \(D\), and write
\[
D_{\rm good}
=
\prod_{\ell^e\Vert D_{\rm good}}\ell^e
\]
over the good primes
\[
\ell\nmid6a(b^2-3ac).
\]
After divisor pigeonholing on the near-linear root lane, fix
\[
g
=
\gcd(D_{\rm good},P'(x))
=
\prod_{\ell^e\Vert D_{\rm good}}\ell^{d_\ell}
\tag{1}
\]
for all retained roots.

The previous note used the score congruence and derivative congruence
separately.  Intersecting them gives a sharper physical pitch.

## 1. Local intersection pitch

At one good prime \(\ell^e\):

- the fixed cubic score fibre with derivative valuation \(d=d_\ell\) lies
  in \(O_P(1)\) classes modulo
  \[
  \ell^{\max(\lceil e/2\rceil,e-d)};
  \]
- the condition
  \[
  v_\ell(P'(x))=d
  \]
  lies inside \(O_P(1)\) simple derivative-root classes modulo
  \[
  \ell^d
  \]
  (with the exact-depth exclusion at the next digit only shrinking the
  set).

Therefore their intersection lies in \(O_P(1)\) classes modulo
\[
\boxed{
\ell^{b(e,d)},
\qquad
b(e,d)=\max(d,e-d).
}
\tag{2}
\]
Indeed
\[
\max(d,e-d)\ge\lceil e/2\rceil.
\]

## 2. Global balanced pitch

Define
\[
\boxed{
Q_{\rm bal}(D_{\rm good},g)
=
\prod_{\ell^e\Vert D_{\rm good}}
\ell^{\max(d_\ell,e-d_\ell)}.
}
\tag{3}
\]

By CRT, the retained roots occupy only
\[
M^{o(1)}
\]
classes modulo \(Q_{\rm bal}\).

Three useful lower bounds are immediate:
\[
\boxed{
Q_{\rm bal}\ge g,
}
\tag{4}
\]
\[
\boxed{
Q_{\rm bal}\ge D_{\rm good}/g,
}
\tag{5}
\]
and
\[
\boxed{
Q_{\rm bal}^2\ge D_{\rm good}.
}
\tag{6}
\]

More precisely,
\[
\boxed{
\frac{Q_{\rm bal}^2}{D_{\rm good}}
=
\prod_{\ell^e\Vert D_{\rm good}}
\ell^{|2d_\ell-e|}.
}
\tag{7}
\]
The right side measures the total deviation from exact half-depth
ramification.

## 3. Near-linear root occupancy forces \(Q_{\rm bal}\le n\)

The commensurate rich fan supplies a score residue containing
\[
n^{1-o(1)}
\]
actual roots at critical height
\[
M=n^{2+o(1)}.
\]
After the \(M^{o(1)}\) class decomposition modulo \(Q_{\rm bal}\), one class
contains \(n^{1-o(1)}\) roots.

One residue class modulo \(Q_{\rm bal}\) contains at most
\[
1+\frac{M}{Q_{\rm bal}}
\]
integers in the physical interval.  Hence
\[
\boxed{
Q_{\rm bal}\le n^{1+o(1)}.
}
\tag{8}
\]

Equations (4)--(6) recover and sharpen the previous bounds:
\[
\boxed{
g\le n^{1+o(1)},
\qquad
D_{\rm good}/g\le n^{1+o(1)},
\qquad
D_{\rm good}\le n^{2+o(1)}.
}
\tag{9}
\]

## 4. Near-\(n^2\) moduli are forced to half-depth

From (7)--(8),
\[
\boxed{
\prod_{\ell^e\Vert D_{\rm good}}
\ell^{|2d_\ell-e|}
\le
\frac{n^{2+o(1)}}{D_{\rm good}}.
}
\tag{10}
\]

Thus if
\[
D_{\rm good}\ge n^{2-\varepsilon},
\]
then
\[
\boxed{
\prod_{\ell^e\Vert D_{\rm good}}
\ell^{|2d_\ell-e|}
\le
n^{\varepsilon+o(1)}.
}
\tag{11}
\]

At the extreme
\[
D_{\rm good}=n^{2-o(1)},
\]
the deviation product is subpower:
\[
\boxed{
\prod_{\ell^e\Vert D_{\rm good}}
\ell^{|2d_\ell-e|}
=
n^{o(1)}.
}
\tag{12}
\]

So almost all polynomial mass of the good-prime modulus is forced into
prime powers with
\[
d_\ell=e/2+o_{\log\ell}(\log n)
\]
in aggregate.  Equivalently the derivative gcd and complementary modulus
are both critical:
\[
\boxed{
g=n^{1+o(1)},
\qquad
D_{\rm good}/g=n^{1+o(1)}
}
\tag{13}
\]
whenever \(D_{\rm good}=n^{2-o(1)}\).

## 5. Physical interpretation

The surviving high good-prime modulus is not merely “ramified”.  Its
valuation is forced to split nearly evenly between:

- the derivative depth \(g\);
- the transverse score depth \(D_{\rm good}/g\).

The actual roots lie on a lane whose pitch is
\[
Q_{\rm bal}=n^{1+o(1)}
\]
when \(D_{\rm good}=n^{2-o(1)}\).  Since \(M=n^{2+o(1)}\), the corresponding
index interval has length
\[
M/Q_{\rm bal}=n^{1+o(1)}.
\]
Thus the endpoint is a near-dense physical progression at the critical
root scale.

This is substantially narrower than an arbitrary prime-power ramification
sector.

## 6. Remaining ranges

There are now three distinct commensurate regimes.

1. **Super-\(n^2\) common scale.**  The previous note forces polynomial mass
   onto the fixed finite bad-prime set.
2. **Near-\(n^2\) good scale.**  Equation (12) forces balanced half-depth
   ramification and a critical-pitch physical root lane.
3. **Lower moderate scale.**
   \[
   n^{1-o(1)}\le D_{\rm good}\le n^{2-\varepsilon}.
   \]
   The half-depth rigidity weakens and further arithmetic input is still
   required.

The next useful attack should exploit the near-dense progression in regime
2, while regime 1 is handed to fixed-bad-prime machinery.
