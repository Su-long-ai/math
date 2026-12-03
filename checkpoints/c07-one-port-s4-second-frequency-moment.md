# C07 checkpoint 11 — second frequency moment of the one-port S4 trace replaces A_t by J_t

**Status: PROVED same-frequency second-moment gain.**
Issue: #28. Branch: research/c07-external-theorems.

C08 checkpoint 21 proves
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}A_tB_tJ_t^2,
\]
while the phase-blind pointwise bound is
\[
\|X_{\xi,\chi}\|_{S_4}^4
\ll
B_t^2J_t^2.
\]

Using signed average times positive supremum therefore gives only
\[
A_tB_t^3J_t^4
\]
for the two-port same-frequency product.

The current checkpoint attacks exactly that loss.

Using the global physical port closing theorem from C07 CP09, the second
frequency moment has an eight-neighbor relation in which every
seven-coordinate projection has subpower fibre. Applying the weighted
eight-variable Loomis--Whitney inequality before summing the physical
boundary buckets gives
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^8
\ll
M^{o(1)}B_t^3J_t^5.
}
\tag{1}
\]

The same bound holds for \(Y\). Consequently
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\|Y_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}B_t^3J_t^5.
}
\tag{2}
\]

Since
\[
\|XDY\|_{HS}
\le
\|X\|_{S_4}\|Y\|_{S_4}
\]
for the center-state sign matrix \(D\), (2) gives the new joint collision
upper
\[
\boxed{
\mathcal E_{H,\nu}
\ll
M^{o(1)}B_t^3J_t^5.
}
\tag{3}
\]

Compared with C08 checkpoint 21, the second frequency moment replaces
exactly one factor
\[
A_t
\quad\text{by}\quad
J_t.
\]

No independent second character or frequency is introduced.

---

## 1. Local root loads

At the selected exact level \(t\), write
\[
m_R=\frac1{N_{g(R)}}.
\]

Recall
\[
A_x
=
\sum_{R:x\in V(R)}m_R,
\qquad
B_t=\sum_xA_x^2,
\]
and define the local square load
\[
\boxed{
J_x
=
\sum_{R:x\in V(R)}m_R^2.
}
\tag{4}
\]

Every record has only \(O(1)\) physical roots, so
\[
\boxed{
\sum_xJ_x
\ll
J_t,
}
\tag{5}
\]
where
\[
J_t=\sum_Rm_R^2.
\]

For one boundary root \(x\), put
\[
E_x
=
\sum_{R:x\in V(R)}m_R^{8/7}.
\tag{6}
\]

Interpolation between the local \(L^1\) and \(L^2\) masses gives
\[
\boxed{
E_x
\le
A_x^{6/7}J_x^{1/7}.
}
\tag{7}
\]

Indeed
\[
\|m\|_{8/7}
\le
\|m\|_1^{3/4}\|m\|_2^{1/4},
\]
and raising to the \(8/7\) power yields (7).

---

## 2. One spectral S4 rectangle

Suppress the bounded cross-code refinements.

For one port,
\[
X_{\xi,\chi}(a,r)
=
\sum_{\substack{s\\a(r,s)=a}}
m_rm_s\,
e_p(\xi\zeta(r,s))
\chi(\nu(r,s)).
\]

Expanding
\[
S_X(\xi,\chi)
:=
\|X_{\xi,\chi}\|_{S_4}^4
\]
produces one physical rectangle with

- two full center records \(r,r'\);
- two physical boundary roots \(a,b\);
- four outer neighbor records
  \[
  s_1,s_2,s_3,s_4
  \]
  in boundary pattern
  \[
  a,b,b,a;
  \]
- center weight
  \[
  m_r^2m_{r'}^2;
  \]
- outer weight
  \[
  m_{s_1}m_{s_2}m_{s_3}m_{s_4};
  \]
- spectral word label
  \[
  H(C)
  =
  \zeta_1-\zeta_2+\zeta_3-\zeta_4,
  \]
  \[
  Q(C)
  =
  \nu_1\nu_2^{-1}\nu_3\nu_4^{-1}.
  \]

Thus
\[
S_X(\xi,\chi)
=
\sum_C
w(C)\,
e_p(\xi H(C))
\chi(Q(C)).
\tag{8}
\]

---

## 3. Squaring the S4 trace gives an eight-neighbor relation

Expand
\[
S_X(\xi,\chi)^2.
\]

There are now

- four center records
  \[
  r_1,r_2,r_3,r_4;
  \]
- four boundary roots
  \[
  a,b,c,d;
  \]
- eight outer neighbors
  \[
  s_1,\ldots,s_8,
  \]
  in the two rectangle patterns
  \[
  a,b,b,a
  \quad\text{and}\quad
  c,d,d,c.
  \]

Averaging the same physical frequency pair
\[
(\xi,\chi)
\]
imposes
\[
\boxed{
H(C_1)+H(C_2)=0,
}
\tag{9}
\]
\[
\boxed{
Q(C_1)Q(C_2)=1.
}
\tag{10}
\]

No second independent spectral variable is used.

---

## 4. Any seven neighbors determine the eighth with subpower fibre

Fix the four centers and the four boundaries.

Choose any seven of
\[
s_1,\ldots,s_8.
\]

Equations (9)--(10) prescribe the missing transition's physical joint label
\[
(\zeta,\nu).
\]

Its source port is already fixed by the corresponding full center record.

C07 CP09 proves the stronger all-boundary statement
\[
\text{fixed source + prescribed }(\zeta,\nu)
\Longrightarrow
O_P(1)
\text{ target chords}.
\]

Hence the missing target chord has \(O_P(1)\) residue choices even before
the required rectangle boundary equality is imposed. Fixed exact-\(t\)
record provenance contributes only \(M^{o(1)}\) physical neighbors.

Therefore every seven-coordinate projection of the eight-neighbor relation
has fibre
\[
\boxed{M^{o(1)}.}
\tag{11}
\]

The statement is symmetric in all eight neighbor positions.

---

## 5. Weighted eight-variable Loomis--Whitney at fixed centers and boundaries

Fix
\[
r_1,r_2,r_3,r_4,a,b,c,d.
\]

By (11), the weighted Loomis--Whitney / Finner inequality gives
\[
\sum_{\text{relation}}
\prod_{i=1}^8m_{s_i}
\ll
M^{o(1)}
\prod_{i=1}^8
\left(
\sum_{s_i\text{ allowed}}
m_{s_i}^{8/7}
\right)^{7/8}.
\tag{12}
\]

For a neighbor using boundary \(a\), the allowed set is a subset of the
records containing \(a\), so its \(8/7\)-moment is at most \(E_a\).

Each boundary occurs in exactly two neighbor positions. Hence (12) is at
most
\[
M^{o(1)}
E_a^{7/4}
E_b^{7/4}
E_c^{7/4}
E_d^{7/4}.
\tag{13}
\]

---

## 6. Sum the boundary buckets

By (7),
\[
E_x^{7/4}
\le
A_x^{3/2}J_x^{1/4}.
\]

Therefore
\[
\sum_xE_x^{7/4}
\le
\sum_x
(A_x^2)^{3/4}J_x^{1/4}.
\]

Hölder with exponents \(4/3\) and \(4\) gives
\[
\boxed{
\sum_xE_x^{7/4}
\le
B_t^{3/4}
\left(\sum_xJ_x\right)^{1/4}
\ll
B_t^{3/4}J_t^{1/4}.
}
\tag{14}
\]

Summing (13) independently over
\[
a,b,c,d
\]
therefore gives
\[
\boxed{
\text{eight-neighbor/boundary mass}
\ll
M^{o(1)}B_t^3J_t.
}
\tag{15}
\]

This is the exact place where the second frequency moment gains over
average-times-supremum: the fourth boundary moment is interpolated
symmetrically with the local square loads \(J_x\).

---

## 7. Sum the four true center weights

The two S4 rectangles carry the center factor
\[
m_{r_1}^2m_{r_2}^2m_{r_3}^2m_{r_4}^2.
\]

Thus
\[
\sum_{r_1,r_2,r_3,r_4}
m_{r_1}^2m_{r_2}^2m_{r_3}^2m_{r_4}^2
=
J_t^4.
\tag{16}
\]

Combining (15)--(16),
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
S_X(\xi,\chi)^2
\ll
M^{o(1)}B_t^3J_t^5.
}
\tag{17}
\]

This is (1).

The same argument applies to the right port:
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
S_Y(\xi,\chi)^2
\ll
M^{o(1)}B_t^3J_t^5.
}
\tag{18}
\]

---

## 8. Same-frequency two-port product

By Cauchy in the same physical \((\xi,\chi)\) index,
\[
\begin{aligned}
&\frac1{p(p-1)}
\sum_{\xi,\chi}
S_X(\xi,\chi)S_Y(\xi,\chi)\\
&\qquad\le
\left(
\frac1{p(p-1)}\sum S_X^2
\right)^{1/2}
\left(
\frac1{p(p-1)}\sum S_Y^2
\right)^{1/2}.
\end{aligned}
\]

Hence
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\|Y_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}B_t^3J_t^5.
}
\tag{19}
\]

Schatten Hölder for
\[
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}
\]
then gives
\[
\boxed{
\mathcal E_{H,\nu}
\ll
M^{o(1)}B_t^3J_t^5.
}
\tag{20}
\]

---

## 9. Exact gain and remaining barrier

C08 checkpoint 21 plus a positive supremum gave
\[
\mathcal E_{H,\nu}
\ll
M^{o(1)}
A_tB_t^3J_t^4.
\]

Equation (20) replaces
\[
\boxed{A_t\longrightarrow J_t.}
\tag{21}
\]

Since every row weight is at most one,
\[
J_t\le A_t,
\]
so this is never worse and is a genuine improvement whenever the fixed-level
mass is not concentrated on unit row weights.

It is still not a complete scalar closure from the present positive hard
ledger alone. Using only
\[
B_t\le D_tn^{-\delta+o(1)},
\qquad
J_t\le D_tn^{-1-\delta+o(1)},
\]
gives
\[
B_t^3J_t^5
\le
D_t^8n^{-5-8\delta+o(1)},
\]
whereas the current common-boundary lower chain can be as small as
\[
D_t^8n^{-16-o(1)}.
\]

Thus another global saving is still required for arbitrarily small
\(\delta\).

This checkpoint proves that the missing saving is after the first
same-frequency square-function gain; it is no longer legitimate to use
signed average on one port and positive supremum on the other as the
frontier.

---

## 10. Successor

The next gain must exploit one of the structures still discarded by
(12)--(20):

1. the exact common-boundary pairing between the two neighbors in each root
   bucket, rather than bounding both by the full \(A_x,J_x\) loads;
2. cross-center overlap of the two-sided joint-label incidence graphs from
   C07 CP10;
3. the near-uniform walk-label \(p^{-1}\) delocalization from C02, but now
   inserted after the second-frequency rectangle state has been formed.

No further one-variable closing theorem can improve (20) by itself.

No global STATUS.md or HANDOFF.md edit is made.
