# C02 checkpoint — CP88 low-doubling branch already gives dense almost-functional lift-to-shift coupling

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED quantitative coupling extracted from the full critical-shift menu. Scalar eighth remains OPEN because the remaining shift fibre is \(K^{\varepsilon+o(1)}\), not yet bounded/subpower uniformly.

Fix the CP88 terminal partner \(f\) and a small constant

\[
0<\varepsilon<1/10.
\]

Assume CP88 falls in its low-doubling / non-translation-broad branch.

Then one can retain a physical correspondence graph

\[
\boxed{
H\subset\mathcal B\times\mathcal B
}
\]

with

\[
\boxed{
|E(H)|
\ge
K^{2-\varepsilon-o(1)}
}
\tag{1}
\]

such that every edge carries both

1. its actual critical absolute group shift
   \[
   a\in G_q=\mathbf F_q\times\mathbf F_q^\times;
   \]
2. its canonical exact CRT vector translation
   \[
   v=(\Delta\rho,\Delta L)\in\mathbf Z^2.
   \]

Moreover

\[
\boxed{
\#\{a:\exists\,e\in E(H)\text{ with lift vector }v\text{ and shift }a\}
\le
K^{\varepsilon+o(1)}
}
\tag{2}
\]

for every retained exact lift vector \(v\).

There are at least

\[
\boxed{
K^{1-\varepsilon-o(1)}
}
\tag{3}
\]

distinct retained lift vectors.

Each selected critical shift \(a\) still contributes

\[
\boxed{
K^{1-\varepsilon-o(1)}
}
\tag{4}
\]

physical edges with one fixed exact lift vector \(v_a\).

Thus CP88 Branch B is already a strong approximate version of the desired terminal theorem:

\[
\boxed{
\text{canonical exact lift vector}
\Longrightarrow
K^{\varepsilon+o(1)}
\text{-sized menu of absolute one-port shifts}
}
\tag{5}
\]

on a \(K^{2-\varepsilon-o(1)}\)-sized physical incidence set.

The remaining task is to improve the \(K^\varepsilon\) menu to subpower/bounded size, or show that a power-sized exceptional fibre lies on a paid characteristic-zero carrier.

---

## 1. Recall the CP88 non-broad construction

Let \(\mathcal A^{\rm crit}\) be the broad critical shift menu.

Up to subpower factors,

\[
|\mathcal A^{\rm crit}|
\ge
K^{1-o(1)}.
\tag{6}
\]

For every retained non-translation-broad shift \(a\), CP88 chooses one exact outer-score translation \(U_a\) with

\[
\boxed{
m_a(U_a)
\ge
K^{1-\varepsilon-o(1)}.
}
\tag{7}
\]

Here

\[
m_a(U)
=
\#\{
(s,s')\in\Gamma_a:
S(s')-S(s)=U
\}.
\]

The physical edge sets for distinct shifts are disjoint because one ordered physical pair has one unique quotient shift.

CP88 also proves

\[
\boxed{
\#\{a:U_a=U\}
\le
K^{\varepsilon+o(1)}
}
\tag{8}
\]

for every integer \(U\).

---

## 2. The selected popular edges form a dense physical graph

For every retained \(a\), keep only the edges counted by \(m_a(U_a)\).

Let the union be \(H_0\).

Because different \(a\)'s have disjoint physical edge sets,

\[
|E(H_0)|
=
\sum_a m_a(U_a).
\]

Using (6)--(7),

\[
\boxed{
|E(H_0)|
\ge
K^{2-\varepsilon-o(1)}.
}
\tag{9}
\]

Thus the score-energy branch is not merely a global numerical lower bound: it comes with an explicit dense physical correspondence graph carrying the original group-shift labels.

---

## 3. One exact score translation has only two canonical CRT vector lifts

For every strip record use

\[
S=\rho+Q L,
\qquad
Q=pq,
\qquad
0\le\rho<Q.
\]

For one ordered edge,

\[
U=S'-S
=
(\rho'-\rho)+Q(L'-L).
\tag{10}
\]

Put

\[
\delta=\rho'-\rho.
\]

Then

\[
-(Q-1)\le\delta\le Q-1.
\]

For fixed \(U\), the congruence

\[
\delta\equiv U\pmod Q
\]

has at most two solutions in this interval.

Once \(\delta\) is fixed,

\[
\Delta L=(U-\delta)/Q
\]

is fixed.

Therefore

\[
\boxed{
U
\Longrightarrow
\text{at most two canonical lift vectors }
(\Delta\rho,\Delta L).
}
\tag{11}
\]

This is an absolute constant, independent of \(K,p,q,M\).

---

## 4. Refine every shift to one exact lift vector

Fix one selected critical shift \(a\).

Its \(m_a(U_a)\) edges split between at most two vector translations by (11).

Keep the larger half and call its vector

\[
v_a=(\Delta\rho_a,\Delta L_a).
\]

Then

\[
\boxed{
\#\{
e\in\Gamma_a:
v(e)=v_a
\}
\ge
\frac12m_a(U_a)
=
K^{1-\varepsilon-o(1)}.
}
\tag{12}
\]

Let \(H\) be the union of these refined edge sets over all retained \(a\).

Again the shift-labelled edge sets are disjoint, so

\[
\boxed{
|E(H)|
\ge
K^{2-\varepsilon-o(1)}.
}
\tag{13}
\]

This proves (1) and (4).

---

## 5. One vector has only a small shift menu

A canonical vector \(v=(\delta,d)\) determines its exact score translation

\[
U(v)=\delta+Qd.
\tag{14}
\]

Therefore

\[
v_a=v
\Longrightarrow
U_a=U(v).
\]

Apply CP88's bound (8):

\[
\#\{a:v_a=v\}
\le
\#\{a:U_a=U(v)\}
\le
\boxed{
K^{\varepsilon+o(1)}
}.
\tag{15}
\]

This is the almost-functional lift-to-shift statement (2).

---

## 6. There are many distinct exact lift vectors

There are \(K^{1-o(1)}\) retained critical shifts.

Each vector receives at most \(K^{\varepsilon+o(1)}\) shifts by (15).

Hence the number of different vectors is at least

\[
\boxed{
K^{1-\varepsilon-o(1)}.
}
\tag{16}
\]

This proves (3).

---

## 7. Physical meaning of the vector

On the fixed p-row / distinct q-column strip,

\[
v=(\Delta\rho,\Delta L)
\]

retains simultaneously:

- the exact score translation
  \[
  U=\Delta\rho+pq\,\Delta L;
  \]
- the nonzero native q-shift
  \[
  \tau=\Delta\rho\bmod q;
  \]
- the p-row congruence
  \[
  p\mid\Delta\rho;
  \]
- the canonical CRT wrap choice;
- the literal integer lift jump \(\Delta L\).

So (15) is genuinely stronger than saying that exact score difference \(U\) has a small group-shift menu: it is already resolved at the full canonical lift state used by the synchronized-strip P0.

---

## 8. What remains

For fixed \(\varepsilon>0\), (15) still permits a polynomial shift menu.

That is not enough to claim scalar closure.

But it sharply reduces the missing theorem. It is now sufficient to prove any one of:

1. **fibre improvement**
   \[
   \#\{a:v_a=v\}
   \le
   K^{o(1)}
   \]
   for every exponent-relevant lift vector outside paid carriers;

2. **large-fibre carrier extraction:** if one \(v\) supports
   \[
   K^c
   \]
   distinct critical shifts for some fixed \(c>0\), then the corresponding physical edges lie on one bounded-degree characteristic-zero carrier;

3. **fixed-power expansion:** a \(K^c\)-sized shift fibre at one exact vector forces the one-port label image to expand by \(K^{c'}\), contradicting the C01 low-doubling carrier.

Any exact one-dimensional power-rich carrier produced in route 2 is already paid by the C02 terminal-curve and C01 Bombieri--Pila checkpoints.

---

## 9. Quantitative role of epsilon

CP88 allows any sufficiently small fixed \(\varepsilon>0\).

Thus the polynomial loss in (15) can be made arbitrarily small compared with a fixed target saving exponent.

This is useful for a final epsilon-budget argument, but it must not be silently relabelled \(K^{o(1)}\): the constants in the structural refinements are taken after \(\varepsilon\) is fixed.

The rigorous current statement is the \(K^{\varepsilon+o(1)}\) menu in (15).

No global STATUS.md / HANDOFF.md edit is made.
