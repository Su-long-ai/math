# C02 checkpoint 08 — fourth-scale fixed-J bound upgrades the true row-normalized prime average

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted transfer. Scalar eighth remains open.

Main currently transfers the older Lai--Wu fixed-\(J\) bound
\[
A(J)\ll n^{5-\sigma+o(1)},
\qquad
\sigma=\frac1{23750},
\]
to the genuine A01 row-normalized first-prime average, obtaining a
single-\(J\) contribution \(n^{-3-\sigma+o(1)}\).

C02 checkpoint 02 has since sharpened the raw nonzero-\(J\) slice to
\[
A(J)\ll n^{4+o(1)}.
\]
Because the integrator transfer uses only positivity, reciprocal row
weights \(\le1\), and bounded first-prime overlap of one nonzero exact
level, the stronger raw estimate transfers verbatim.

The resulting single-\(J\) prime-average norm is
\[
\boxed{n^{-4+o(1)}},
\]
a full extra power below the fixed-ratio target \(n^{-3+o(1)}\).

## 1. Raw fourth-scale theorem, with the live nonzero level

For a same-level pair of signed four-root records, write
\[
D(q)=D(q')=t,
\qquad
h=h(q),\quad h'=h(q'),
\]
and
\[
J
=
\Psi(q)-\Psi(q'),
\qquad
\Psi(q)
=
\frac{h^4+4\kappa h^2-4th}{3}.
\]

Assume
\[
J\ne0.
\]
Put
\[
\delta=h-h'.
\]
Then
\[
\boxed{\delta\mid3J}
\tag{1}
\]
and
\[
\boxed{
4t
=
(h+h')(h^2+h'^2+4\kappa)-\frac{3J}{\delta}.
}
\tag{2}
\]

For fixed \(J,\delta,h\), equation (2) fixes \(t\) exactly.

The live A01 covariance uses
\[
t\ne0.
\]
Hence the unique thick C02 cell \((t,h)=(0,0)\) is absent.  The direct
fixed-\((t,h)\) divisor factorization therefore gives uniformly
\[
\boxed{
c_t(h)\ll M^{o(1)}n
\qquad(t\ne0).
}
\tag{3}
\]

The ordinary defect lies in an interval of length \(O(M)\).  For one
divisor \(\delta\mid3J\),
\[
\sum_h c_{t(h)}(h)c_{t(h)}(h-\delta)
\ll
M^{1+o(1)}n^2.
\tag{4}
\]
Actual \(J\) has polynomial height, so
\[
\tau(3|J|)=M^{o(1)}.
\]
At critical height
\[
M=n^{2+o(1)},
\]
(4) yields
\[
\boxed{
A_{\ne0}(J)
:=
\#\{(q,q'):t(q)=t(q')\ne0,\ J(q,q')=J\}
\ll n^{4+o(1)}.
}
\tag{5}
\]

Endpoint-disjointness and every live selector only reduce this count.

## 2. Optional per-prime strengthening

Fix one usable first prime \(p\).  A live record has
\[
p\mid t.
\]
For fixed \(J\ne0\) and \(\delta\mid3J\), equation (2) gives
\[
4t(h)
=
(2h-\delta)\bigl(h^2+(h-\delta)^2+4\kappa\bigr)
-\frac{3J}{\delta}.
\tag{6}
\]
This is a genuine cubic polynomial in \(h\), with leading coefficient \(4\).

For all sufficiently large first primes, the congruence
\[
p\mid t(h)
\tag{7}
\]
therefore has at most three residue classes \(h\bmod p\).  Since
\[
p=M^{1-o(1)}
\]
and \(|h|=O(M)\), each residue class has only \(M^{o(1)}\) physical integer
lifts.  Combining with (3),
\[
\boxed{
A_p(J)
\ll
M^{o(1)}n^2
}
\tag{8}
\]
for one fixed first prime and one fixed nonzero \(J\).

This per-prime form is not needed for the global transfer below, but it
shows that the fourth-scale theorem is compatible with the actual
first-prime geometry rather than arising only after summing unrelated
levels.

## 3. Insert the original reciprocal row weights

For one good first prime \(p\), let
\[
\mathcal F_p(J)
=
\sum_{\substack{q,q'\\
t(q)=t(q')\ne0\\
J(q,q')=J}}
\frac{\mathbf 1_{\rm live,p}(q,q')}
{N_{p,g(q)}N_{p,g(q')}}.
\tag{9}
\]

Every nonempty row has \(N_{p,g}\ge1\), so
\[
\mathcal F_p(J)
\le
\#\{(q,q'):\mathbf1_{\rm live,p}=1,\ t(q)=t(q'),\ J(q,q')=J\}.
\tag{10}
\]

A fixed nonzero level \(t\) has only \(O_P(1)\) prime divisors in the
fixed-ratio first-prime band.  Consequently one unmarked physical pair is
counted by only \(O_P(1)\) values of \(p\).  Summing (10),
\[
\sum_p\mathcal F_p(J)
\ll_P
A_{\ne0}(J).
\tag{11}
\]
Using (5),
\[
\boxed{
\sum_p\mathcal F_p(J)
\ll
n^{4+o(1)}.
}
\tag{12}
\]

No row population has been replaced or dropped in the wrong direction:
the actual \(1/(N_gN_h)\) weights are present in (9).

## 4. Genuine first-prime average

The original conditional covariance carries the explicit factor \(n^{-4}\).
Let
\[
N_{\rm pr}=n^{2-o(1)}
\]
be the number of usable first primes, and
\[
\overline V
=
\frac1{N_{\rm pr}}\sum_pV_p.
\]
Bounded overlap of nonzero prime supports gives the same Parseval step as
the main integrator note:
\[
\|\overline V\|_{2,J}^2
\ll
\frac{n^{-4}}{N_{\rm pr}^2}
\sum_p\mathcal F_p(J).
\tag{13}
\]
By (12),
\[
\boxed{
\|\overline V\|_{2,J}^2
\ll
n^{-4+o(1)}
\qquad(J\ne0).
}
\tag{14}
\]

The fixed-ratio target is
\[
n^{-3+o(1)}.
\]
Thus one exact nonzero \(J\)-slice has a full \(n^{-1+o(1)}\) saving.

If normalized root coefficients are used instead, the explicit \(n^{-4}\)
in (13) is already absorbed; the numerical conclusion is identical after
using one normalization convention consistently.

## 5. Near-linear exact-J menus are paid

For an exact nonzero menu \(\mathcal J\), positivity gives
\[
\|\overline V\|_{2,\mathcal J}^2
\ll
|\mathcal J|\,n^{-4+o(1)}.
\tag{15}
\]
Therefore
\[
\boxed{
|\mathcal J|
\le n^{1-o(1)}
\quad\Longrightarrow\quad
\|\overline V\|_{2,\mathcal J}^2
\ll n^{-3+o(1)}.
}
\tag{16}
\]

More quantitatively, if a prime-averaged band carries an excess
\[
n^{-3+\eta-o(1)},
\]
then a surviving nonzero-\(J\) sector must occupy at least
\[
\boxed{
n^{1+\eta-o(1)}
}
\tag{17}
\]
different exact \(J\)-values.

This replaces the older threshold
\[
n^{\sigma+\eta-o(1)}
\]
coming from the Lai--Wu fixed-\(J\) estimate.

## 6. Consequence for the current common residual

The latest main handoff restricts the live reverse-load obstruction to the
small-row box
\[
G^2H<n^{2+o(1)}
\qquad(G\ge H),
\]
together with large C03 rooted row loads and anchored B03/C04 structure.

After (16), that residual may additionally assume:

\[
\boxed{
\text{the true row-normalized mass is spread over }
>n^{1-o(1)}
\text{ exact nonzero }J\text{-values.}
}
\tag{18}
\]

Thus broad-\(J\) is no longer a tiny Lai--Wu power threshold.  It is a
near-linear exact-label requirement inside the already-small row box.

This makes a canonical charged map to anchored B03 labels substantially
more rigid: any branch supported on a sublinear \(J\)-menu is already paid
before the B03 phase/lift dichotomy is invoked.

## 7. Successor

The next useful target should combine, on the small-row box,

1. the C03 rooted loads
   \[
   r_G^-(y)r_H^+(u)/(GH);
   \]
2. the anchored B03 full label from C04; and
3. the now near-linear exact \(J\)-spread.

A sufficient theorem would show that one fixed rooted B03 state can meet
only \(M^{o(1)}\) (or even \(n^{1-\epsilon}\)) distinct exact \(J\)-values
inside the live fixed-\(t\) transition family, unless B01's phase-rich
alternative already supplies the required square-function saving.

Do not return to a fixed-\(J\) estimate: in the actual normalization all
sublinear exact-\(J\) menus are now closed.
