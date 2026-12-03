# C03 checkpoint 134 — after the standard q-exception deletion, the eight-divisor p/q support grid has no q-active column

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED integration correction to the newest C08 eight-divisor p/q support-grid successor. Scalar eighth remains OPEN.

C08's newest eight-divisor checkpoint proves a correct raw support rule:

- p-divisible divisor codes, if any, lie in one horizontal upper/lower row;
- q-divisible divisor codes, if any, lie in one vertical record column.

C04 checkpoint 99 gives a stronger fact on the same synchronized strip.

There is at most one q-column
\[
C_{\rm exc}
\]
for which the depressed norm
\[
\Lambda(S_C)
\]
is divisible by q.  After deleting that single strip record, every live exact
record \(R\) satisfies
\[
\boxed{
q\nmid \sigma_R,\qquad q\nmid\tau_R,
}
\tag{1}
\]
and likewise q does not divide the complementary quotient factors
\(\Delta_{\sigma_R},\Delta_{\tau_R}\).

In the C01/C08 aligned eight-divisor P0 the two canonical translations
\[
d_*,\qquad v
\]
are already fixed, and every arithmetic configuration is indexed by one base
record \(R\) through the four-record parallelogram
\[
R,\quad R+d_*,\quad R+v,\quad R+v+d_*.
\tag{2}
\]

Therefore the unique q-exceptional strip record can occur in (2) for at most
four base records \(R\):

\[
R=C_{\rm exc},
\]
\[
R=C_{\rm exc}-d_*,
\]
\[
R=C_{\rm exc}-v,
\]
or
\[
R=C_{\rm exc}-v-d_*.
\tag{3}
\]

So deleting every eight-divisor configuration which touches the exceptional
record costs only
\[
\boxed{O(1)}
\tag{4}
\]
configurations.

The aligned heavy family has
\[
K^{1-o(1)}
\]
bases.  Hence (4) is negligible.

On the surviving power-rich eight-divisor family we may assume

\[
\boxed{
q\nmid D_{r,\epsilon}
\quad
\text{for every }
r\in\{0,U,V,U+V\},
\ \epsilon\in\{0,1\}.
}
\tag{5}
\]

Thus C08's raw q-support statement
"at most one vertical q-active column"
sharpens on the live cleaned P0 to

\[
\boxed{
\text{there is no q-active divisor-code column at all.}
}
\tag{6}
\]

Consequently the proposed divisor-support geometry is not genuinely
transverse after the standard cleanup:

\[
\boxed{
p:\text{ at most one horizontal role row},
\qquad
q:\text{ empty support}.
}
\tag{7}
\]

This matters because C01 has independently proved a sharp no-go:

> one-prime divisibility/incidence for the polynomial-height fixed-derivative
> carrier cannot by itself force enough concentration or a contradiction.

Therefore the newest eight-divisor P0 must **not** rely on the raw
p-horizontal / q-vertical support picture as a two-dimensional closing
mechanism.

The q-prime remains essential elsewhere:

- it is the native finite field in which the physical derivative label
  \((\zeta,\nu)=b\) is imposed;
- it fixes distinct strip columns;
- it enters CRT height/lift provenance.

But after the q-exception deletion it does not appear as a prime divisor of
the eight divisor codes themselves.

The correct elimination target is therefore:

\[
\boxed{
\text{two fixed derivative equations over }\mathbf F_q
+
\text{eight characteristic-zero divisor supports}
+
\text{one-row p-support restriction},
}
\tag{8}
\]

not a symmetric p/q divisor-support grid.

Any future resultant argument must obtain its second transverse constraint
from the actual q-field derivative equations or from characteristic-zero
lift arithmetic, not from q dividing a divisor code.

---

## 1. C04 q-unit theorem

For one exact translated pair
\[
R\to R'
\]
with nonzero score translation, C04 proves that after deleting the unique
q-exceptional strip column,
\[
q\nmid \sigma,\tau,\sigma',\tau'.
\]

The proof is stronger than a gcd statement.

Since
\[
\sigma\mid\Lambda(S_R),
\qquad
\tau\mid\Lambda(S_R-h),
\]
and
\[
q\mid h,
\]
upper and lower norm values have the same residue modulo q.

Because \(\Lambda\) is affine with q-unit slope, exactly one q-column can
make them zero modulo q.

Delete that record and every divisor code on every remaining record is a
q-unit.

---

## 2. Apply it to the four records of the aligned P0

The aligned C01 eight-divisor checkpoint fixes
\[
d_*,v
\]
once and for all.

Every base \(R\) gives four records
\[
R_{00}=R,
\quad
R_{10}=R+d_*,
\quad
R_{01}=R+v,
\quad
R_{11}=R+v+d_*.
\]

Each record contributes an upper divisor \(\sigma\) and lower divisor
\(\tau\).

If none of these four records is the unique exceptional strip record, C04
checkpoint 99 applies to all eight codes and gives (5).

---

## 3. Exceptional-record deletion costs at most four bases

Let the unique exceptional record, if it exists, be \(E\).

For a fixed position in the parallelogram, solving
\[
R+\alpha d_*+\beta v=E,
\qquad
\alpha,\beta\in\{0,1\},
\]
determines \(R\) uniquely in the canonical lift coordinate.

There are four positions.

Hence
\[
\#\{R:
E\in\{R,R+d_*,R+v,R+v+d_*\}\}
\le4.
\]

This proves (4).

No density estimate or Cauchy loss is needed.

---

## 4. Consequence for C08's support grid

C08 proves the q-support implication
\[
q\mid D_{r,\epsilon},\ q\mid D_{r',\epsilon'}
\Longrightarrow
r=r'.
\]

After (5), the antecedent never occurs.

So this implication remains true but vacuous on the cleaned main family.

The p-support rule remains nontrivial:
\[
p\mid D_{r,\epsilon}
\Longrightarrow
\epsilon=\epsilon_p^*
\]
for one possible role row.

Thus only one prime-divisor support direction survives.

---

## 5. Why this does not remove q from the problem

The fixed derivative equations are still genuine q-field equations:
\[
\partial_UF_{e_0}=b,
\qquad
\partial_UF_f=b.
\]

The q-column shifts
\[
0,U,V,U+V
\]
remain pairwise distinct modulo q.

So q supplies geometric/transcendence information through the actual
physical B04/B09 rational maps.

What disappears is only the plan to detect q by asking which integer divisor
codes are multiples of q.

This is an important distinction.

---

## 6. Updated elimination strategy

Do not search merely for a resultant factor forcing

\[
q\mid D_{r,\epsilon},\qquad
q\mid D_{r',\epsilon'}
\]
across two columns.

Those q-divisible divisor-code components are already absent.

Useful factors must instead do one of:

1. force a forbidden p-cross-role support pattern;
2. force equality/alignment of two exact divisor coordinates outside the
   fixed gcd mask;
3. force a bounded-degree characteristic-zero carrier;
4. use both q-field derivative equations to impose an additional algebraic
   relation among the eight q-unit divisor coordinates;
5. produce an explicit genuine symmetry/countermodel.

---

## 7. Relation to C01 one-prime no-go

C01's latest derivative-incidence checkpoint constructs a polynomial-height
formal model in which one-prime modular derivative structure remains
nonexpanding while exact score values stay Sidon.

Therefore after the q-divisor support is deleted, the remaining p-support
rule alone cannot be advertised as the missing terminal transverse
constraint.

The second constraint must come from the actual derivative equations or
integer lift geometry.

---

## 8. Verdict

**PROVED:** the unique q-active divisor column can be deleted at constant
cost from the aligned eight-divisor family.

**CANONICAL CLEANED P0:** all eight divisor codes are q-units.

**CORRECTION:** the p/q divisor-support grid is not genuinely transverse on
the live power-rich family; q-divisor support is empty.

**NEXT:** eliminate the two genuine q-field derivative equations against the
eight q-unit divisor coordinates and the surviving p-row support rule.
