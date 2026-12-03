# C01 checkpoint — fixed-center pair-state Schur gives the one-port spectral fourth moment at \(J_t^4\)

**Status: PROVED one-port first spectral moment. Scalar eighth remains OPEN.**

C08's one-port operator is
\[
X_{\xi,\chi}(a,r)
=
\sum_{\substack{s\\a(r,s)=a}}
m_rm_s\,
e_p(\xi\zeta(r,s))
\chi(\nu(r,s)),
\qquad
m_R=\frac1{N_{g(R)}}.
\]

Earlier positive bookkeeping gives
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}A_tB_tJ_t^2.
\]

The joint two-port pair-state theorem is stronger at this **first**
spectral moment.

Fix the two full center records \(r,r'\).  Group one \(S_4\) rectangle by
its first outer ordered pair
\[
x=(s_1,s_2),
\]
which fixes its ordered graph boundary \((a,b)\).  Additive/multiplicative
orthogonality asks the second outer pair
\[
y=(s_4,s_3)
\]
to have prescribed relative physical walk label
\[
(H,\nu)=(0,1)
\]
with respect to \(x\).

C01/C07 prove that, at fixed full centers and fixed \(x\), the number of
such \(y\)'s is \(M^{o(1)}\), and symmetrically in the reverse direction.
Therefore the outer-pair relation is a two-sided subpower-degree graph.

With outer-pair amplitude
\[
f(s_1,s_2)=m_{s_1}m_{s_2},
\]
its \(\ell^2\) norm satisfies
\[
\|f\|_2^2
\le
\left(\sum_s m_s^2\right)^2
=
J_t^2.
\]
Schur gives, for every fixed center pair,
\[
\boxed{
\text{averaged rectangle mass}
\ll
M^{o(1)}J_t^2.
}
\]
Summing the true center factor
\[
m_r^2m_{r'}^2
\]
adds another
\[
J_t^2.
\]

Hence
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}J_t^4.
}
\tag{1}
\]
The same holds for \(Y\).

This removes \(A_t,B_t\) completely from the **first** one-port spectral
moment.  They survive only in the second same-frequency moment / cross-label
coherence.

---

## 1. Exact \(S_4\) rectangle

Expanding
\[
S_X(\xi,\chi):=\|X_{\xi,\chi}\|_{S_4}^4
\]
gives
\[
\sum_{a,b}
\sum_{r,r'}
m_r^2m_{r'}^2
\sum_{\substack{
s_1,s_2,s_3,s_4\\
a(r,s_1)=a,\ a(r,s_2)=b\\
a(r',s_3)=b,\ a(r',s_4)=a
}}
\prod_{i=1}^4m_{s_i}
\]
times
\[
e_p\!\left(
\xi(\zeta_1-\zeta_2+\zeta_3-\zeta_4)
\right)
\chi\!\left(
\nu_1\nu_2^{-1}\nu_3\nu_4^{-1}
\right).
\tag{2}
\]

Average over the **one physical** frequency pair:
\[
\frac1{p(p-1)}\sum_{\xi,\chi}.
\]
Orthogonality imposes
\[
\zeta_1-\zeta_2+\zeta_3-\zeta_4=0,
\tag{3}
\]
\[
\nu_1\nu_2^{-1}\nu_3\nu_4^{-1}=1.
\tag{4}
\]

No second projector is inserted.

---

## 2. Pair-state interpretation

For fixed centers \(r,r'\), set
\[
x=(s_1,s_2),
\qquad
y=(s_4,s_3).
\tag{5}
\]

The first pair \(x\) carries the genuine two-port half-label
\[
L_r(x)
=
\left(
\zeta(r,s_1)-\zeta(r,s_2),
\,
\nu(r,s_1)\nu(r,s_2)^{-1}
\right).
\tag{6}
\]

The second pair \(y\) carries
\[
L_{r'}(y)
=
\left(
\zeta(r',s_4)-\zeta(r',s_3),
\,
\nu(r',s_4)\nu(r',s_3)^{-1}
\right).
\tag{7}
\]

Equations (3)--(4) are exactly
\[
\boxed{
L_r(x)=L_{r'}(y).
}
\tag{8}
\]

Moreover the ordered boundary \((a,b)\) is already encoded by \(x\):
\(s_1\) uses boundary \(a\), \(s_2\) boundary \(b\), and \(y\) is required
to use the same ordered pair.

Thus (8) is precisely the fixed-centers joint pair-state graph already
proved in C01/C07.

---

## 3. Two-sided pair degree

The joint voltage/quotient-holonomy theorem gives
\[
\boxed{
\sup_x\deg(x)\le M^{o(1)},
\qquad
\sup_y\deg(y)\le M^{o(1)}.
}
\tag{9}
\]

All exact-\(t\) provenance, cross-code, endpoint-disjointness and finite
orientation restrictions only thin this graph.

Define
\[
f(x)=m_{s_1}m_{s_2},
\qquad
g(y)=m_{s_4}m_{s_3}.
\tag{10}
\]

Schur therefore gives
\[
\sum_{x\sim y}f(x)g(y)
\le
M^{o(1)}\|f\|_2\|g\|_2.
\tag{11}
\]

Since the allowed ordered pairs form a subset of all record pairs,
\[
\|f\|_2^2
=
\sum_xm_{s_1}^2m_{s_2}^2
\le
J_t^2,
\tag{12}
\]
and identically
\[
\|g\|_2^2\le J_t^2.
\tag{13}
\]

Hence for fixed \(r,r'\),
\[
\boxed{
\sum_{x\sim y}
m_{s_1}m_{s_2}m_{s_3}m_{s_4}
\le
M^{o(1)}J_t^2.
}
\tag{14}
\]

---

## 4. Sum the true center weights

The center coefficient in the \(S_4\) rectangle is
\[
m_r^2m_{r'}^2.
\]
Therefore
\[
\sum_{r,r'}m_r^2m_{r'}^2
=
\left(\sum_rm_r^2\right)^2
=
J_t^2.
\tag{15}
\]

Combining (14)--(15),
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
S_X(\xi,\chi)
\le
M^{o(1)}J_t^4.
}
\tag{16}
\]

This proves (1).

---

## 5. Symmetric right port

The right port has the same physical architecture with the roles reversed.
The reverse joint pair-state theorem is already proved, so
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|Y_{\xi,\chi}\|_{S_4}^4
\le
M^{o(1)}J_t^4.
}
\tag{17}
\]

---

## 6. Immediate second-moment corollary

The phase-blind pointwise bound remains
\[
S_X(\xi,\chi)
\le
M^{o(1)}B_t^2J_t^2.
\tag{18}
\]

Therefore
\[
\begin{aligned}
\frac1{p(p-1)}
\sum_{\xi,\chi}S_X(\xi,\chi)^2
&\le
\left(\sup_{\xi,\chi}S_X\right)
\left(
\frac1{p(p-1)}\sum_{\xi,\chi}S_X
\right)\\
&\le
\boxed{
M^{o(1)}B_t^2J_t^6.
}
\end{aligned}
\tag{19}
\]

This improves the \(B_t^3J_t^5\) second-moment bound whenever
\[
J_t\le B_t,
\]
which is always true up to the finite root multiplicity on the current
positive carrier.

Consequently same-frequency Cauchy gives
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
S_X(\xi,\chi)S_Y(\xi,\chi)
\le
M^{o(1)}B_t^2J_t^6.
}
\tag{20}
\]

This matches the best current generic joint-collision upper by a much
shorter operator route.

---

## 7. Exact remaining obstruction

Equation (16) proves that neither

- total record mass \(A_t\),
- boundary root load \(B_t\),
- local target-boundary multiplicity,

is intrinsic to the **first** spectral moment.

They enter only because the same frequency pair may support a coherent
spike:
\[
S_X(\xi,\chi)\gg J_t^4
\]
on a small frequency set.

Thus the unresolved one-port statement is now exactly a frequency
delocalization problem:
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
S_X(\xi,\chi)^2
\stackrel{?}{\ll}
M^{o(1)}J_t^8.
}
\tag{21}
\]

If (21) and its \(Y\)-analogue hold, then
\[
\mathcal E_{H,\nu}
\ll
M^{o(1)}J_t^8.
\tag{22}
\]

On the near-uniform hard branch
\[
J_t\le D_tn^{-2+\varepsilon},
\]
this gives
\[
J_t^8
\le
D_t^8n^{-16+8\varepsilon},
\]
exactly the scale of the current collision lower
\[
D_t^8n^{-16-o(1)}.
\]

So (21) is the correctly normalized near-uniform closure target.

---

## 8. Successor

Do not seek another one-port fixed-label fibre: all such local degrees are
already subpower.

The next target is the **second frequency moment** of the pair-state
Schur family itself.

Equivalently, write the fixed-center pair-state adjacency as
\[
A_\ell^{r,r'}
\]
for the physical half-label \(\ell=(H,\nu)\).
The first moment only uses
\[
\|A_\ell^{r,r'}\|_{2\to2}\le M^{o(1)}.
\]

The second moment must control coherent reuse of many different labels
across different center pairs.

The existing fixed-row center reverse theorem shows this is generically a
bounded-degree center-incidence problem; the only local algebraic residue is
its bounded-degree critical locus.

That critical-locus / cross-center overlap is now the unique near-uniform
one-port obstruction.

No global STATUS.md or HANDOFF.md edit is made.
