# Spectral branch — Gram-feature coding and the off-diagonal feature-shift frontier

**Branch:** \`research/spectral-signed-positive-transfer\`  
**Status: PROVED exact feature identities, constant fixed-row fibre, \(O(n)\) global feature fibres, and \(n^{-1}\) Schur on every fixed feature shift. The unrestricted scalar eighth remains OPEN.**

The preceding two-chain audit isolated a genuine obstruction: a physical
parallel-ladder tensor transition need not lie in the C01 full-frequency
all-\(\delta\) Gram relation, even on a root-injective same-row cell with
zero exact raw-moment curl.

This note identifies the correct replacement.

For one conditional state define its **Gram feature**
\[
\boxed{
F(e)=(C(e),K(e)),
}
\]
where \(C\) is the alternate pair-score and \(K\) is the product of the two
alternate pair-potentials.

On a globally root-injective root-scale carrier:

1. fixed original row \(g\) and fixed \((C,K)\) contain only \(O_P(1)\)
   physical conditional states;
2. fixed \((C,K)\), allowing every row, contain only \(O_P(n)\) physical
   states;
3. every fixed feature-shift slice
   \[
   F(e')-F(e)=\Delta
   \]
   has forward and reverse degree \(O_P(n)\);
4. therefore every fixed feature-shift physical kernel has the same
   \(M^{o(1)}n^{-1}\) weighted Schur bound as the zero-shift all-\(\delta\)
   kernel.

Consequently the current signed obstruction is not local geometry at
\(\Delta=0\).  It is **coherent aggregation over the feature shifts**
\(\Delta\).

This is the exact analogue, one level later, of the historical
cross-\(\delta\) problem.

---

## 1. Conditional state and alternate Gram vertices

For clarity write the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\qquad p>3.
\]

A conditional state in original row \(g\) is
\[
e=((x,y),(z,w))
\]
with
\[
P(x)-P(y)=P(z)-P(w)=g
\quad\text{in }\mathbf F_p.
\tag{1}
\]

Use the alternate pair vertices
\[
U=(x,w),
\qquad
V=(y,z).
\tag{2}
\]

Put
\[
T(a,b)=P(a)+P(b),
\qquad
\Phi(a,b)=3a^2+3b^2.
\tag{3}
\]

Equation (1) gives
\[
\boxed{
T(U)=T(V)=:C(e).
}
\tag{4}
\]

Define
\[
\boxed{
K(e)=\Phi(U)\Phi(V).
}
\tag{5}
\]

These are exactly the two invariants which survive the genuine shared
\((\gamma,r,s)\) orthogonality in the C01 full-frequency Gram.

---

## 2. Exact relation to the natural potential point

Use the existing natural potential coordinates
\[
\Tau=x^2+y^2+z^2+w^2,
\]
\[
k=x^2-y^2-z^2+w^2.
\tag{6}
\]

Then
\[
x^2+w^2=\frac{\Tau+k}{2},
\qquad
y^2+z^2=\frac{\Tau-k}{2}.
\tag{7}
\]

Therefore
\[
\Phi(U)=\frac32(\Tau+k),
\qquad
\Phi(V)=\frac32(\Tau-k).
\tag{8}
\]

Hence the Gram potential-product coordinate is
\[
\boxed{
K(e)
=
\frac94(\Tau^2-k^2).
}
\tag{9}
\]

So the full-frequency Gram feature is not independent of the historical
potential geometry.  Its second coordinate is exactly the split-conic
invariant of the natural potential point.

This identity is useful because all existing potential-point / cofactor
fibre theorems remain on the same physical state.

---

## 3. Same-row first B09 phase is exactly the cofactor phase

For the two original chords put
\[
j=x-y,\qquad q=Q(x,y),
\]
\[
j'=z-w,\qquad q'=Q(z,w),
\]
where
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]

The row identity (1) is
\[
jq=j'q'=g.
\tag{10}
\]

The genuine first B09 phase is
\[
\lambda(e)
=
\frac{jq'-j'q}{jq}
=
\frac{q'}q-\frac{j'}j.
\tag{11}
\]

From (10),
\[
\frac{q'}q=\frac{j}{j'}.
\]
Therefore
\[
\boxed{
\lambda(e)
=
\frac{j}{j'}-\frac{j'}j.
}
\tag{12}
\]

This is exactly the historical cofactor phase
\[
\lambda_{\rm cof}=a-a^{-1},
\qquad
a=j/j'.
\]

Thus the potential/cofactor checkpoints and the C01 Gram feature are
literally coordinates of the same conditional state.

The physical one-character quotient phase
\[
\theta=\lambda/\mu
\]
still contains the genuine symmetric switched factor \(\mu\); equation
(12) does not replace the nonlinear quotient phase by a vertex gauge.

---

## 4. Fixed \((g,C,K)\) has absolute residue fibre

Fix
\[
g,\ C,\ K.
\]

Write
\[
U=(a,b),\qquad V=(c,d).
\]

A state with these data satisfies
\[
P(a)+P(b)=C,
\tag{13}
\]
\[
P(c)+P(d)=C,
\tag{14}
\]
\[
P(d)-P(b)=g,
\tag{15}
\]
\[
\Phi(a,b)\Phi(c,d)=K.
\tag{16}
\]

These are exactly equations (14)--(17) of the proved
full-frequency fixed-\(\delta\) C01 checkpoint, with the output row
specialized to \(h=g\).

That proof rules out every positive-dimensional component for every
\(K\), including \(K=0\), and Bézout gives
\[
3\cdot3\cdot3\cdot4=108.
\]

Therefore
\[
\boxed{
\#\{e:\operatorname{row}(e)=g,\ F(e)=(C,K)\}
\le108
}
\tag{17}
\]
over the algebraic closure, counting multiplicity.

On the bank-first root-injective physical support this immediately gives
the same \(O_P(1)\) physical fibre.

Any exact-level, B09, carry, endpoint or role restriction only thins it.

---

## 5. Fixed \((C,K)\), all rows, has only \(O(n)\) physical states

Now allow the original row to vary.

Choose the alternate pair \(U=(a,b)\) with
\[
T(U)=C.
\]

On a globally \(p\)-root-injective physical root support, the proved
pair-score theorem gives
\[
\boxed{
\#\{U:T(U)=C\}\le 3n.
}
\tag{18}
\]

If
\[
K\ne0,
\]
then \(\Phi(U)\ne0\) and (5) fixes
\[
\Phi(V)=K/\Phi(U).
\]
The pair-code theorem
\[
(T(V),\Phi(V))=(C,L)
\Longrightarrow
\#V\le6
\tag{19}
\]
leaves at most six \(V\)'s.

If
\[
K=0,
\]
then either \(\Phi(U)=0\) or \(\Phi(V)=0\).  Use (19) on the zero-potential
pair and (18) on the other.

Thus in all cases
\[
\boxed{
\#\{e:F(e)=(C,K)\}
\ll_P n.
}
\tag{20}
\]

This is the same counting mechanism behind the all-\(\delta\) union-degree
theorem, but it is worth stating as a feature-cell theorem.

---

## 6. Weighted mass of one Gram feature cell

The genuine conditional-state atom satisfies
\[
\omega_e
=
\frac1{n^2N_{g(e)}}
\le n^{-2}.
\tag{21}
\]

Combining (20)--(21),
\[
\boxed{
M_{C,K}
:=
\sum_{e:F(e)=(C,K)}\omega_e
\ll_P n^{-1}.
}
\tag{22}
\]

Consequently
\[
\boxed{
\sum_{C,K}M_{C,K}^2
\le
\left(\max_{C,K}M_{C,K}\right)
\sum_e\omega_e
\ll_P
n^{-1}\sum_e\omega_e.
}
\tag{23}
\]

This has an important interpretation.

A proof strategy which asks the positive source to put a **polynomial
fraction** of its mass in one fixed Gram feature cell is generally pointed
in the wrong direction: one feature cell is already a target-scale object.

The full-frequency Gram projection is useful as a signed contraction, not
as a large positive bucket.

---

## 7. Every fixed feature-shift slice has \(O(n)\) degree

For
\[
\Delta=(\Delta_C,\Delta_K)\in\mathbf F_p^2
\]
define the physical feature-shift relation
\[
\mathcal R_\Delta
=
\{(e,e'):F(e')=F(e)+\Delta\}.
\tag{24}
\]

Fix one input state \(e\).

Then the target feature
\[
F(e')=(C',K')
=
(C(e)+\Delta_C,\ K(e)+\Delta_K)
\]
is fixed.

By (20), there are only
\[
O_P(n)
\]
physical target states \(e'\).

Therefore
\[
\boxed{
\deg^+(\mathcal R_\Delta)\ll_P n.
}
\tag{25}
\]

The same argument with input and output interchanged gives
\[
\boxed{
\deg^-(\mathcal R_\Delta)\ll_P n.
}
\tag{26}
\]

No all-\(\delta\) orthogonality is required for this feature-shift
cardinality statement.

---

## 8. Weighted Schur on every fixed feature shift

Let
\[
K_\Delta(e,e')
=
1_{(e,e')\in\mathcal R_\Delta}
u_{e,e'}
\sqrt{\omega_e\omega_{e'}},
\qquad
|u_{e,e'}|\le1.
\tag{27}
\]

Using
\[
\omega_e\le n^{-2}
\]
and (25)--(26), Schur gives
\[
\boxed{
\|K_\Delta\|_{2\to2}
\ll_P n^{-1}
}
\tag{28}
\]
uniformly in every
\[
\Delta\in\mathbf F_p^2.
\]

The same statement holds with arbitrary contraction-valued Hilbert
decorations on the related pairs.

Thus \(\Delta=0\) is not analytically special at the level of one fixed
feature slice.  The zero-shift all-\(\delta\) theorem is special because the
shared \((\gamma,r,s)\) orthogonality selects it automatically.

---

## 9. Correct interpretation of the ladder counterexample

The explicit \(p=31\) ladder cell in
\`spectral-two-chain-tensor-vs-full-frequency-gram.md\`
has
\[
F_{\rm in}=(10,24),
\qquad
F_{\rm out}=(6,4)
\]
modulo \(31\).

Hence its feature shift is
\[
\boxed{
\Delta=(-4,-20)=(27,11)\pmod{31}.
}
\tag{29}
\]

It lies outside the zero-shift Gram block, but it lies in one perfectly
lawful fixed-shift block to which (28) applies.

The failure of the naive all-\(\delta\) identification therefore does not
destroy the \(n^{-1}\) local operator scale.  It moves the problem from one
slice to the **sum over feature shifts**.

---

## 10. New exact spectral frontier

Decompose any physical two-chain tensor transfer by the feature shifts:
\[
\boxed{
T_\chi
=
\sum_{\Delta\in\mathbf F_p^2}
T_{\chi,\Delta},
}
\tag{30}
\]
where
\[
T_{\chi,\Delta}
=
\sum_F
\Pi_{F+\Delta}T_\chi\Pi_F.
\]

Every fixed slice has the target operator scale
\[
\boxed{
\|T_{\chi,\Delta}\|
\lesssim
M^{o(1)}n^{-1}
}
\tag{31}
\]
whenever its support is restricted to the actual physical relation and the
native state weights are inserted once.

What is not legal is the absolute sum
\[
\sum_\Delta\|T_{\chi,\Delta}\|.
\]

At root scale
\[
p\asymp n,
\]
there are \(p^2\asymp n^2\) formal feature shifts.

Thus the remaining problem is exactly
\[
\boxed{
\text{cross-}\Delta F\text{ coherence}.
}
\tag{32}
\]

This is the correct post-all-\(\delta\) analogue of the old cross-row
difference problem.

---

## 11. Why existing B09/potential geometry is relevant to (32)

Equations (9) and (12) identify two parts of the feature-shift geometry with
existing physical coordinates:

- \(K\) is the split-conic invariant of the natural potential point;
- the same-row first B09 phase is the cofactor phase.

Moreover the existing checkpoints prove:

- fixed natural potential point + original row has \(O(1)\) physical fibre;
- fixed natural potential point + cofactor phase has \(O(1)\) fibre outside
  one already-paid exceptional cell;
- inside one potential point the row-to-cofactor-phase incidence has bounded
  degree on both sides;
- same-potential / distinct-cofactor-phase fourth traces are already paid by
  the genuine single-character quotient holonomy.

Therefore a large coherent family of feature shifts cannot be treated as an
anonymous \(p^2\)-menu.  Its \(K\)-component already lives on an explicit
potential conic and its first B09 coordinate is an existing bounded-degree
physical code.

The missing theorem must exploit this before taking absolute values over
\(\Delta\).

---

## 12. Highest-value successor

The next useful theorem should take one of two forms.

### A. Feature-shift large sieve

Construct a Fourier/Hilbert transform in the true Gram-feature coordinates
which retains
\[
\Delta_C,\Delta_K
\]
until after the B09/centered scalar block is inserted, and prove
\[
\left\|
\sum_\Delta T_{\chi,\Delta}
\right\|
\ll
M^{o(1)}n^{-1}
\]
or the weaker power needed by the scalar ledger.

The pointwise bound (28) is already available; only cross-shift coherence is
open.

### B. Coherent-shift inverse

If the sum over \(\Delta\) is supercritical, extract a polynomial family of
feature shifts which are simultaneously coherent for the same physical
character and centered scalar frequency.

Use
\[
K=\frac94(\Tau^2-k^2)
\]
and
\[
\lambda_{\rm first}
=
j/j'-j'/j
\]
to route that family into the existing potential/cofactor/B09 incidence
machinery or into a new bounded-degree carrier.

Either outcome is strictly narrower than the former generic
signed-to-positive problem.

The unrestricted scalar eighth remains OPEN.
