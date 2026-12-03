# C02 checkpoint — a modular dual-hyperbola path has an exact outer-shift carry

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact-lift refinement of the root-private fixed-\((\tau,c)\) path. Scalar eighth remains OPEN.

C02's root-private transversal checkpoint shows that a high fixed modular
four-state label
\[
(\tau,c)\in\mathbf F_p\times\mathbf F_p^\times
\]
forms a physical path
\[
q_0,q_1,\ldots,q_\ell
\]
with
\[
C_{i+1}-C_i=\tau,
\qquad
(A_{i+1}-A_i)(B_{i+1}-B_i)=c.
\]

The current owner routing requires us to distinguish this modular score-plane
shift from one fixed **exact** pair-score shift.

This checkpoint makes that distinction explicit.

For every physical record \(q_i\), let
\[
S_i=T(U_i)\in\mathbf Z
\]
be the exact integer score of its first alternate pair.  Choose the standard
residue representative \(\bar C_i\in[0,p-1]\) and write
\[
\boxed{
S_i=\bar C_i+p k_i.
}
\tag{1}
\]

Because
\[
C_{i+1}=C_i+\tau\pmod p,
\]
there is one deterministic wrap bit/integer
\[
\epsilon_i\in\{-1,0,1\}
\]
(depending only on the chosen representatives of \(C_i,C_{i+1},\tau\)) such
that
\[
\bar C_{i+1}-\bar C_i
=
\bar\tau-p\epsilon_i,
\]
where \(\bar\tau\in[0,p-1]\) represents \(\tau\).

Hence the exact outer pair-score shift is
\[
\boxed{
\Delta T_i
=
S_{i+1}-S_i
=
\bar\tau+p\,\lambda_i,
\qquad
\lambda_i:=k_{i+1}-k_i-\epsilon_i\in\mathbf Z.
}
\tag{2}
\]

Thus every modular fixed-\((\tau,c)\) path carries an additional exact
integer **outer-shift carry**
\[
\lambda_i.
\]

The A02 fixed-exact-shift theorem applies after \(\lambda_i\) is fixed:
for every exact value
\[
\Delta T=\bar\tau+p\lambda
\]
and every nonzero centered product \(c\),
\[
\boxed{
N_t(\Delta T,c)
\ll M^{o(1)}n.
}
\tag{3}
\]

Therefore any long modular path has the following genuine dichotomy for every
threshold \(R\ge1\):

1. **carry-rich:** the path realizes at least \(R\) distinct exact
   outer-shift carries \(\lambda_i\); or
2. **carry-frozen:** one exact shift
   \[
   \Delta T=\bar\tau+p\lambda
   \]
   occurs on at least
   \[
   \boxed{
   \ell/R
   }
   \tag{4}
   \]
   path edges.

The carry-frozen branch is now inside the already-proved exact
\((t,\Delta T,W_\square)\) fibre theorem; the carry-rich branch has a real
Fourier-frequency spread that is invisible if \(\tau\) is reduced modulo
\(p\) too early.

---

## 1. Exact score lifts along the path

For one record
\[
q_i=(U_i,V_i)
\]
at the common exact level \(t\),
\[
T(U_i)-T(V_i)=t.
\]

Write
\[
T(U_i)=S_i=\bar C_i+pk_i.
\]

Then automatically
\[
T(V_i)=S_i-t.
\]

Thus the same outer-shift carry \(\lambda_i\) controls both alternate pairs:
\[
T(U_{i+1})-T(U_i)
=
T(V_{i+1})-T(V_i)
=
\bar\tau+p\lambda_i.
\tag{5}
\]

This is exactly the exact shift appearing in
\`a02-fixed-exact-shift-centered-linear-fibre.md\`.

---

## 2. Centered product label is unchanged

Along one path edge,
\[
\xi_i=A_{i+1}-A_i,
\qquad
\zeta_i=B_{i+1}-B_i.
\]

The live four-state product label is
\[
c=\xi_i\zeta_i.
\]

A02's convention is
\[
W_\square=-\xi_i\zeta_i.
\]

Therefore fixing the current modular label \(c\ne0\) is exactly fixing the
A02 centered value
\[
W_\square=-c\ne0.
\tag{6}
\]

No new label is introduced.

---

## 3. Exact fixed-shift fibre

A02 proves, for
\[
t\ne0,\qquad
\Delta T\ne0,\qquad
W_\square\ne0,
\]
that the total number of ordered same-level physical record pairs with these
three exact labels is
\[
\ll M^{o(1)}n.
\]

For the present path,
\[
\Delta T=\bar\tau+p\lambda.
\]

If this exact shift is nonzero, equation (3) follows immediately.

If
\[
\bar\tau+p\lambda=0,
\]
then since
\[
0<\bar\tau<p
\]
for the live modular branch \(\tau\ne0\), no integer \(\lambda\) can satisfy
it.  Hence every path edge is automatically in the nonzero exact-shift
branch.

So (3) applies without another exceptional lane.

---

## 4. Carry-rich / carry-frozen dichotomy

Let a path have \(\ell\) edges and let
\[
\Lambda=\{\lambda_i:0\le i<\ell\}.
\]

If
\[
|\Lambda|\ge R,
\]
we are in the carry-rich branch.

Otherwise
\[
|\Lambda|<R.
\]
Pigeonhole gives some
\[
\lambda\in\Lambda
\]
used on at least
\[
\ell/R
\]
edges, proving (4).

The same statement applies to a union of root-private paths after summing
their edge multiplicities.

---

## 5. Why the exact carry matters

The existing signed A01/A02 factorization keeps the real Fourier variable
dual to exact
\[
\Delta T\in\mathbf Z.
\]

Therefore distinct values
\[
\bar\tau+p\lambda
\]
are genuinely orthogonal before any modular Mellin step.

By contrast the positive four-state majorant used in the current C02
owner route has already folded these exact shifts to
\[
\tau\bmod p.
\]

This checkpoint identifies the precise information lost by that folding.

A final signed argument should therefore spend exact-\(\Delta T\)
orthogonality **before** replacing the path by its modular \((\tau,c)\)
label.

---

## 6. Interaction with the linear exact fibre

Suppose the carry-frozen branch contains \(m\) path edges at one exact
shift.

Equation (3) gives only
\[
m\le n^{1+o(1)}.
\]

This linear bound is compatible with the known affine-matching obstructions
and should not be expected to become sublinear from fixed-fibre information
alone.

Hence the next useful step is not another exact-shift point count.

One must either:

- exploit the physical root-private path structure inside that linear fibre;
  or
- show that a power-large modular contribution necessarily uses many exact
  carries, so the real Fourier variable supplies the missing square sum.

---

## 7. Successor

Return to the full dyadic fixed-level energy before modular folding.

For each modular \((\tau,c)\), refine it by the exact carry
\[
\lambda
\]
from (2).

The next quantitative target is an exact-carry square-function inequality:
\[
\sum_{\lambda}
|\mathcal N_{\tau,c,\lambda}|^2
\]
with the original \(1/N_g\) weights.

A successful estimate may use A02's
\[
N_t(\Delta T,W)\ll n^{1+o(1)}
\]
together with the root-private transversal/path decomposition.

The goal is to determine whether summing exact carries recovers a strict
power before the current modular same-shift Cauchy step.

No global STATUS.md or HANDOFF.md edit is made.
