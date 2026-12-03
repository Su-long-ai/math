# C01 checkpoint — fixed-shift matching removes the square-root barrier from heavy-strip joint Parseval

**Status: PROVED major strengthening of the synchronized-strip signed bridge. Scalar eighth remains OPEN at complete-book strictness, not projection order.**

The original heavy-strip joint-Parseval theorem used
\[
\sum_{\tau,H}N_{\tau,H}^2\le T^2
\]
for the principal-character subtraction.  This produced the artificial
threshold
\[
T\lesssim q,
\qquad
K\lesssim q^{1/2}
\]
on a \(K\)-leaf complete book.

The synchronized CRT geometry gives a much stronger exact estimate.

Because the leaves occupy distinct q-columns,
\[
\tau_{jk}=C_k-C_j,
\]
and for every fixed \(\tau\) the directed leaf-pair graph is a partial
matching.  Hence each \((\tau,H)\)-cell contains at most \(K\) pair atoms.

Therefore
\[
\boxed{
\sum_{\tau,H}N_{\tau,H}^2\le KT.
}
\]

Substituting this into the exact nonprincipal Parseval identity gives
\[
\boxed{
\mathcal V_{\rm np}
\ge
T\left(1-\frac K{q-1}\right).
}
\]

So whenever
\[
K\le (1-\eta)(q-1),
\]
the positive zero-curl strip furnishes genuine nonprincipal joint spectral
mass
\[
\mathcal V_{\rm np}\ge \eta T
\]
with **no square-root restriction**.

The weighted theorem is equally clean.  If \(a_e\ge0\) are arbitrary pair
coefficients and
\[
Q=\sum_ea_e^2,
\]
then
\[
\boxed{
\mathcal V_{\rm np}
\ge
Q\left(1-\frac K{q-1}\right).
}
\]

Thus the previous effective-support threshold \(P^2/Q\lesssim q\) is not the
correct obstruction on a synchronized CRT book.  The only remaining
projection-order endpoint is a near-full-prime book \(K\asymp q\).

---

## 1. Exact CRT score-shift matching

Let
\[
\mathcal B=\{R_1,\dots,R_K\}
\]
be one canonical synchronized root-private strip.

The leaves occupy distinct q-columns.  Write their q-native score residues
as
\[
C_1,\dots,C_K\in\mathbf F_q,
\qquad
C_j\ne C_k\ (j\ne k).
\]

For an ordered pair of distinct leaves,
\[
\tau_{jk}=C_k-C_j.
\tag{1}
\]

Fix
\[
\tau\in\mathbf F_q.
\]

For each source \(j\), a target \(k\) with
\[
\tau_{jk}=\tau
\]
must satisfy
\[
C_k=C_j+\tau.
\]
By distinctness of the \(C_k\)'s there is at most one such target.

Likewise each target has at most one source.

Hence
\[
\boxed{
E_\tau
=
\{(j,k):\tau_{jk}=\tau\}
\text{ is a partial matching},
}
\tag{2}
\]
and
\[
\boxed{|E_\tau|\le K.}
\tag{3}
\]

This is exact and does not use any character or voltage geometry.

---

## 2. Unweighted principal subtraction

Retain the genuine joint cells
\[
N_{\tau,H,c}
\]
and
\[
N_{\tau,H}
=
\sum_{c\ne0}N_{\tau,H,c}.
\]

Let
\[
T
=
\sum_{\tau,H,c}N_{\tau,H,c}
\]
be the live nonzero-product pair count.

The \(H\)-partition refines \(E_\tau\), so
\[
N_{\tau,H}\le K.
\tag{4}
\]

Therefore
\[
\begin{aligned}
\sum_{\tau,H}N_{\tau,H}^2
&\le
K\sum_{\tau,H}N_{\tau,H}\\
&=
\boxed{KT.}
\end{aligned}
\tag{5}
\]

The exact joint nonprincipal variance is
\[
\mathcal V_{\rm np}
=
\sum_{\tau,H,c}N_{\tau,H,c}^2
-
\frac1{q-1}
\sum_{\tau,H}N_{\tau,H}^2.
\tag{6}
\]

Because the cells contain literal pair atoms,
\[
\sum_{\tau,H,c}N_{\tau,H,c}^2\ge T.
\tag{7}
\]

Insert (5) and (7):
\[
\boxed{
\mathcal V_{\rm np}
\ge
T-\frac{KT}{q-1}
=
T\left(1-\frac K{q-1}\right).
}
\tag{8}
\]

This is the strengthened positive-to-signed bridge.

---

## 3. The square-root threshold disappears

Previously the principal term was bounded by
\[
T^2/(q-1).
\]
On a complete \(K\)-book,
\[
T\asymp K^2,
\]
so that estimate required
\[
K^2\lesssim q.
\]

Equation (8) instead requires only
\[
K<q-1.
\]

More quantitatively, for any fixed
\[
\eta>0,
\]
if
\[
\boxed{
K\le(1-\eta)(q-1),
}
\tag{9}
\]
then
\[
\boxed{
\mathcal V_{\rm np}\ge\eta T.
}
\tag{10}
\]

In particular if
\[
K\le\frac{q-1}{2},
\]
then
\[
\mathcal V_{\rm np}\ge\frac T2.
\tag{11}
\]

So the signed bridge now covers both the former sub-square-root and
super-square-root polynomial-strip regimes.

---

## 4. Weighted fixed-\(\tau\) matching

Now give every live ordered pair edge \(e=(j,k)\) a nonnegative coefficient
\[
a_e.
\]

For each cell put
\[
M_{\tau,H,c}
=
\sum_{e:x(e)=(\tau,H,c)}a_e
\]
and
\[
M_{\tau,H}
=
\sum_cM_{\tau,H,c}.
\]

Let
\[
Q=\sum_ea_e^2.
\tag{12}
\]

The exact normalized joint nonprincipal variance is
\[
\mathcal V_{\rm np}
=
\sum_{\tau,H,c}M_{\tau,H,c}^2
-
\frac1{q-1}
\sum_{\tau,H}M_{\tau,H}^2.
\tag{13}
\]

The first term satisfies
\[
\sum_{\tau,H,c}M_{\tau,H,c}^2
\ge
\sum_ea_e^2
=
Q
\tag{14}
\]
after the usual pair-atom cell refinement whenever each physical pair is
entered once; more generally equality/lower follows by positivity because
cross terms inside a cell are nonnegative.

For the principal term, each fixed \((\tau,H)\) contains at most \(K\) edges
by (2).  Cauchy inside that cell gives
\[
M_{\tau,H}^2
\le
K
\sum_{e:x(e)=(\tau,H)}a_e^2.
\]
Summing all cells,
\[
\boxed{
\sum_{\tau,H}M_{\tau,H}^2
\le
KQ.
}
\tag{15}
\]

Therefore
\[
\boxed{
\mathcal V_{\rm np}
\ge
Q\left(1-\frac K{q-1}\right).
}
\tag{16}
\]

No linear-mass quantity
\[
P=\sum_ea_e
\]
appears.

---

## 5. Consequence for the previous effective-support audit

The earlier weighted checkpoint obtained
\[
\mathcal V_{\rm np}
\ge
Q-\frac{P^2}{q-1}
=
Q\left(1-\frac{N_{\rm eff}}{q-1}\right),
\qquad
N_{\rm eff}=P^2/Q.
\tag{17}
\]

That inequality remains true abstractly, but on the synchronized CRT book
(16) is stronger whenever
\[
K<N_{\rm eff},
\]
which is the natural complete-book situation.

For equal leaf weights,
\[
N_{\rm eff}\asymp K^2,
\]
so (17) imposed
\[
K^2\lesssim q,
\]
whereas (16) imposes only
\[
K\lesssim q.
\]

Thus the former square-root normalization barrier was not intrinsic.  It
came from forgetting that the exact native score-shift graph is a matching.

---

## 6. Fixed bad characters remain negligible

The fixed-character matching bound gives
\[
\mathcal V_\chi
\le
\frac{KQ}{q-1}
\tag{18}
\]
for every prescribed \(\chi\).

Combine with (16).  If
\[
K\le(1-\eta)(q-1),
\]
then the full nonprincipal mass is
\[
\gg_\eta Q,
\]
while any fixed menu of \(B\) characters contributes only
\[
\ll
B\frac KqQ.
\]

So for
\[
BK=o(q)
\]
the signed lower is genuinely spread over many nonprincipal characters.

The quadratic rooted-hyperbola exception is therefore harmless throughout
every \(K=o(q)\) synchronized strip.

---

## 7. What remains at \(K\asymp q\)

The only projection-order branch not covered with a fixed positive constant
by (16) is
\[
K=(1-o(1))q.
\]

This is a near-full native-score set: the synchronized strip occupies almost
every q-column.

That is qualitatively different from the old super-square-root branch and
should be treated as a near-complete-set stability problem.

It is also the only range where the generic edge-uniform threshold
\[
K_t/P\asymp1/K\lesssim1/q
\]
becomes available, so the already-proved C08 edge-uniform machinery can
re-enter there.

Thus the heavy-strip projection-order dichotomy is now:

1. **\(K\le(1-\eta)q\):** genuine nonprincipal joint spectral mass
   \(\gg_\eta Q\) is automatic;
2. **\(K=(1-o(1))q\):** near-full book; use edge-uniform / dense stability.

There is no separate square-root branch.

---

## 8. Strategic consequence

The canonical heavy-strip route no longer needs a positive carrier theorem
merely because \(K>\sqrt q\).

For every genuinely sub-full synchronized book the positive zero-curl source
already enters the correct one-character + relative-voltage joint spectrum
at pair-\(\ell^2\) scale.

Therefore the live P0 problem is purely **strictness after spectral
placement**:

\[
\boxed{
\text{joint signed pair mass }Q
\quad\Longrightarrow\quad
\text{strict synchronized two-port / TT* upper?}
}
\]

or else construct a physical curve-poor complete-book saturator.

No global STATUS.md or HANDOFF.md edit is made.
