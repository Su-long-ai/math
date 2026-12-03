# C02 checkpoint — exact outer-shift resolution closes the fixed-level four-state energy for every prime

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED target-scale exact-\(\Delta T\) four-state energy at every good critical prime and every nonzero exact level. Scalar eighth remains OPEN only at the proof-order step which folds exact \(\Delta T\) to \(\tau\bmod p\) before squaring.

This is the strongest current C02 fixed-level result.

Fix

- one good critical prime \(p\);
- one genuine exact nonzero record level
  \[
  t\ne0,\qquad p\mid t;
  \]
- two original row-denominator dyadics
  \[
  N_g\asymp G,\qquad N_h\asymp G'.
  \]

For a physical state
\[
q=(U,V),
\qquad
T(U)-T(V)=t,
\]
let
\[
S(q):=T(U)\in\mathbf Z
\]
be the exact integer score of its first alternate pair.

For two states \(q,r\), define the **exact outer score shift**
\[
\boxed{
\Delta T(q,r)=S(r)-S(q)\in\mathbf Z
}
\tag{1}
\]
and retain the genuine nonzero modular centered label
\[
\boxed{
c(q,r)
=
(A_r-A_q)(B_r-B_q)
\in\mathbf F_p^\times.
}
\tag{2}
\]

Then the positive four-state energy resolved at the exact shift,
\[
\mathcal E_t^{\rm exact}(G,G')
=
\sum_{\Delta T\ne0}
\sum_{c\ne0}
\left|
\sum_{\substack{
q\in\mathcal R_G(t),\ r\in\mathcal R_{G'}(t)\\
\Delta T(q,r)=\Delta T\\
c(q,r)=c}}
a_q\overline{b_r}
\right|^2,
\tag{3}
\]
with the original physical state coefficients, satisfies
\[
\boxed{
\mathcal E_t^{\rm exact}(G,G')
\ll
\frac{n^{-2+o(1)}}{(GG')^2}.
}
\tag{4}
\]

In particular it is at the required scalar scale for **every** prime.
No typicality assumption
\[
V_p\le n^{2+o(1)}
\]
is needed.

The proof uses only the exact integer pair-score fibres and the original
row normalization.

The entire remaining fixed-level difficulty is therefore:

\[
\boxed{
\text{coherent folding }
\Delta T\longmapsto \Delta T\bmod p=\tau
\text{ before the square is formed.}
}
\tag{5}
\]

This is exactly the projection/order interface currently assigned to C03.

---

## 1. Exact pair-score state buckets

For an exact integer pair-score \(S\), let
\[
r(S)
=
\#\{U=(u,v)\in A^2:T(U)=S\}.
\]

A state with
\[
S(q)=S
\]
uses

- a first alternate pair of exact score \(S\);
- a second alternate pair of exact score \(S-t\).

Therefore the number of physical states in the exact bucket \(S\), before
row/mask deletion, is at most
\[
\boxed{
m_t(S)\le r(S)\,r(S-t).
}
\tag{6}
\]

The original row dyadic and all live masks only decrease this number.

---

## 2. All nonexceptional exact buckets are subpower

Use the affine depression
\[
27a^2(P(u)+P(v))-2\mu
=
X^3+\kappa X+Y^3+\kappa Y.
\]

As in
\`c02-fixed-level-state-plane-dominated-by-pair-score.md\`,
there is at most one exact pair-score
\[
S_*
\]
at which the transformed prescribed pair sum is zero.

For every
\[
S\ne S_*,
\]
the binary cubic divisor argument gives
\[
\boxed{
r(S)\le D:=M^{o(1)}.
}
\tag{7}
\]

Hence if neither
\[
S,\quad S-t
\]
equals \(S_*\),
\[
\boxed{
m_t(S)\le D^2=M^{o(1)}.
}
\tag{8}
\]

There are only two exceptional state buckets:
\[
S=S_*,
\qquad
S=S_*+t.
\tag{9}
\]

Call all other buckets **clean**.

---

## 3. Exceptional buckets have only linear state count

At
\[
S=S_*,
\]
the other score
\[
S_*-t
\]
is nonexceptional because \(t\ne0\).  Therefore
\[
m_t(S_*)
\le
r(S_*)D
\le
nD.
\]

Likewise
\[
m_t(S_*+t)
\le
D\,r(S_*)
\le
nD.
\]

Thus the entire exceptional state family has size
\[
\boxed{
m_{\rm exc}\le nM^{o(1)}.
}
\tag{10}
\]

This will be paid by its small positive mass.

---

## 4. Fixed exact shift is a bounded-degree state relation on the clean family

Restrict first to clean states.

Fix
\[
\Delta T\ne0.
\]

A source state in exact bucket \(S\) can connect only to target states in the
single exact bucket
\[
S+\Delta T.
\]

By (8), that target bucket contains only
\[
D^2
\]
states.

Therefore the relation graph
\[
q\sim_{\Delta T}r
\iff
S(r)-S(q)=\Delta T
\]
has
\[
\boxed{
\Delta_{\rm out},\Delta_{\rm in}
\le D^2
}
\tag{11}
\]
on the clean state families.

Imposing the extra modular condition
\[
c(q,r)=c
\]
only deletes edges.

Hence for every exact pair
\[
(\Delta T,c),
\]
the corresponding bipartite state graph has Schur/operator norm
\[
\boxed{
\|K_{\Delta T,c}\|_{2\to2}
\le D^2.
}
\tag{12}
\]

No point--curve incidence theorem is needed.

---

## 5. Weighted exact-label energy

Let
\[
x_q=|a_q|,
\qquad
y_r=|b_r|
\]
be positive majorants on the two clean row dyadics.

For one exact label,
\[
N_{\Delta T,c}
=
\sum_{q,r}
x_qy_r
1_{\{\Delta T(q,r)=\Delta T,\ c(q,r)=c\}}.
\]

By (12),
\[
\boxed{
N_{\Delta T,c}
\le
D^2\|x\|_2\|y\|_2.
}
\tag{13}
\]

Every ordered clean state pair contributes to exactly one
\[
(\Delta T,c)
\]
when the zero-\(c\) sector is removed, so
\[
\boxed{
\sum_{\Delta T,c}
N_{\Delta T,c}
\le
\|x\|_1\|y\|_1.
}
\tag{14}
\]

Therefore
\[
\begin{aligned}
\sum_{\Delta T,c}N_{\Delta T,c}^2
&\le
\left(\max_{\Delta T,c}N_{\Delta T,c}\right)
\sum_{\Delta T,c}N_{\Delta T,c}\\
&\le
\boxed{
D^2
\|x\|_2\|y\|_2
\|x\|_1\|y\|_1.
}
\end{aligned}
\tag{15}
\]

This is the exact-shift square-function inequality.

---

## 6. Insert the original row weights

On one original row dyadic,
every state coefficient has magnitude at most
\[
\boxed{
\beta_G
=
n^{-2+o(1)}G^{-1},
\qquad
\beta_{G'}
=
n^{-2+o(1)}(G')^{-1}.
}
\tag{16}
\]

Let the clean state counts be
\[
m_G,\qquad m_{G'}.
\]

Then
\[
\|x\|_1\le m_G\beta_G,
\qquad
\|x\|_2\le \sqrt{m_G}\beta_G,
\]
and similarly for \(y\).

Equation (15) gives
\[
\boxed{
\mathcal E_{\rm clean}^{\rm exact}
\ll
M^{o(1)}
(m_Gm_{G'})^{3/2}
\beta_G^2\beta_{G'}^2.
}
\tag{17}
\]

The total number of fixed-\(t\) states in either endpoint block is at most
\[
n^{2+o(1)}
\]
by the binary pair-score translation bound.  Hence
\[
m_G,m_{G'}\le n^{2+o(1)}.
\]

Substituting into (17),
\[
\mathcal E_{\rm clean}^{\rm exact}
\ll
n^{6+o(1)}
\frac{n^{-8+o(1)}}{(GG')^2}
=
\boxed{
\frac{n^{-2+o(1)}}{(GG')^2}.
}
\tag{18}
\]

This is already stronger than required when \(GG'>1\).

---

## 7. Exceptional exact pair-score buckets are target-scale positively

The exceptional state family on the \(G\)-side has total positive mass
\[
\le
nM^{o(1)}\beta_G
=
\frac{n^{-1+o(1)}}G.
\tag{19}
\]

The total mass of the full \(G'\)-side fixed-level family is at most
\[
n^{2+o(1)}\beta_{G'}
=
\frac{n^{o(1)}}{G'}.
\tag{20}
\]

Therefore the total pair mass involving an exceptional source state is at
most
\[
\frac{n^{-1+o(1)}}{GG'}.
\]

Even if all of it occupies one label, its squared contribution is
\[
\boxed{
\frac{n^{-2+o(1)}}{(GG')^2}.
}
\tag{21}
\]

The same estimate handles exceptional target states, and double counting is
harmless.

Thus adding back the two exceptional exact buckets preserves (4).

---

## 8. Exact shift versus modular shift

Write
\[
\Delta T=\bar\tau+p\lambda.
\]

The exact energy (3) squares **before** summing the lift carry \(\lambda\):
\[
\sum_{\lambda,c}
|\mathcal N_{\bar\tau+p\lambda,c}|^2.
\]

The positive modular four-state energy used in the current support route
instead contains
\[
\boxed{
\sum_{\tau,c}
\left|
\sum_\lambda
\mathcal N_{\bar\tau+p\lambda,c}
\right|^2.
}
\tag{22}
\]

Equation (4) controls the first object.

The only possible loss between (4) and the current modular residual is the
coherent synthesis over different exact outer shifts with the same residue
\(\tau\).

There is no remaining fixed-plane incidence or nontypical-prime obstruction
at exact-\(\Delta T\) resolution.

---

## 9. Compatibility with the signed A01/A02 route

The exact outer shift
\[
\Delta T
\]
is already the genuine real Fourier frequency in
\`a02-fixed-exact-shift-centered-linear-fibre.md\`.

Therefore the signed scalar route has precisely the spectral coordinate
needed to realize the square function in (3), provided that Fourier
orthogonality is used before the modular four-state positive collapse.

No new projector is required.

The modular centered product \(c\) may remain inside the coefficient Hilbert
space; the proof above does not need an exact integer lift of
\(W_\square\).

This is stronger and cleaner than the two-carry fibre refinement.

---

## 10. Main consequence

For C02 the fixed-level arithmetic problem is now closed at exact
outer-shift resolution:

\[
\boxed{
\text{fixed }t
+
\text{exact }\Delta T
\Longrightarrow
\text{target-scale four-state energy for every prime}.
}
\tag{23}
\]

The remaining gap is entirely a proof-order/intertwining statement:

> can the original scalar lower retain the exact-\(\Delta T\) Fourier
> orthogonality until after the four-state product label has been formed?

That question belongs to the active C03 normalization/projection audit.

C02 should not spend further work on nontypical score-plane concentration
unless C03 proves that the scalar proof is forced to fold
\(\Delta T\bmod p\) before squaring.

No global STATUS.md or HANDOFF.md edit is made.
