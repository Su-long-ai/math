# C02 checkpoint — C05 carry Fourier only enforces equality of horizontal levels; it does not resolve their common value

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED projection-order no-go for a tempting exact-carry refinement. Scalar eighth remains OPEN.

The current no-saving branch has a regular dense popular-shift q-column core, while the remaining arithmetic freedom is the common horizontal CRT carry profile.

A natural idea is to use the already-legitimate C05 row-carry Fourier coordinate to refine one fixed native shift
\[
\tau=C(R_k)-C(R_j)
\]
by the **exact horizontal score difference**
\[
t_{jk}=s_{ij}-s_{ik}=s_{i'j}-s_{i'k}.
\]

If this were a genuine direct-sum coordinate, then the fixed-\(\tau\) center matching could be split by exact \(t\); near-maximal synthesis would force high exact carry energy and could feed the existing C08 carry-BSG/reflection dichotomy.

This refinement is **not** supplied by the C05 transform.

C05's Fourier variable enforces only
\[
t_{\rm top}=t_{\rm bot}.
\]
On a fixed exact vertical strip this equality is already automatic, and the corresponding Fourier phase is identically \(1\).

Therefore the C05 carry coordinate is a valid placement device for the equality constraint, but it does not reveal the common value \(t\) as an orthogonal output.

No exact-\(t\) direct sum may be inserted after q-transposition without a second, independently justified scalar projector.

---

## 1. Two horizontal records inside one vertical strip

Fix the two p-rows
\[
i,\ i'
\]
and two strip columns
\[
j,\ k.
\]

Let
\[
s_{ij},\ s_{ik}
\]
be the two top-row physical pair scores and
\[
s_{i'j},\ s_{i'k}
\]
the two bottom-row scores.

The strip has one exact nonzero vertical level
\[
\boxed{
s_{ij}-s_{i'j}
=
s_{ik}-s_{i'k}
=
h.
}
\tag{1}
\]

Hence the horizontal exact differences satisfy
\[
\boxed{
t^{\rm top}_{jk}
:=
s_{ij}-s_{ik}
=
s_{i'j}-s_{i'k}
=:
t^{\rm bot}_{jk}.
}
\tag{2}
\]

This is the zero-curl identity.

---

## 2. C05 row-carry coordinates on the fixed p-rows

Choose integer representatives
\[
\bar i,\bar i'\in\{0,\ldots,p-1\}.
\]

Write the four pair scores as
\[
s_{ij}
=
\bar i+p\,m_{ij},
\qquad
s_{ik}
=
\bar i+p\,m_{ik},
\tag{3}
\]
\[
s_{i'j}
=
\bar i'+p\,m_{i'j},
\qquad
s_{i'k}
=
\bar i'+p\,m_{i'k}.
\tag{4}
\]

C05's exact row-carry level for the top horizontal record is
\[
T^{\rm top}_{jk}
=
m_{ij}-m_{ik}
=
\frac{t^{\rm top}_{jk}}p,
\tag{5}
\]
because the row representative cancels.

Likewise
\[
T^{\rm bot}_{jk}
=
m_{i'j}-m_{i'k}
=
\frac{t^{\rm bot}_{jk}}p.
\tag{6}
\]

Equation (2) says
\[
\boxed{
T^{\rm top}_{jk}=T^{\rm bot}_{jk}.
}
\tag{7}
\]

---

## 3. The legitimate C05 Fourier projector sees only the difference of the two levels

C05 inserts
\[
\mathbf 1_{\{T^{\rm top}=T^{\rm bot}\}}
=
\int_0^1
e\!\left(
\theta[
T^{\rm top}-T^{\rm bot}
]
\right)\,d\theta.
\tag{8}
\]

For the strip pair \((j,k)\),
\[
T^{\rm top}_{jk}-T^{\rm bot}_{jk}
=
m_{ij}-m_{ik}-m_{i'j}+m_{i'k}.
\tag{9}
\]

Using (3)--(4),
\[
p\bigl(T^{\rm top}_{jk}-T^{\rm bot}_{jk}\bigr)
=
s_{ij}-s_{ik}-s_{i'j}+s_{i'k}.
\tag{10}
\]

Rearrange:
\[
s_{ij}-s_{ik}-s_{i'j}+s_{i'k}
=
(s_{ij}-s_{i'j})
-
(s_{ik}-s_{i'k}).
\]

By the fixed-level condition (1),
\[
\boxed{
T^{\rm top}_{jk}-T^{\rm bot}_{jk}=0
}
\tag{11}
\]
for every ordered center pair in the strip.

Therefore
\[
\boxed{
e\!\left(
\theta[
T^{\rm top}_{jk}-T^{\rm bot}_{jk}
]
\right)
=1
}
\tag{12}
\]
for every \(\theta\).

On the heavy strip, the legitimate C05 carry projector is already saturated before any averaging.

---

## 4. Why this does not resolve the common exact level

The identity
\[
\int_0^1 e(\theta[T_1-T_2])\,d\theta
=
1_{T_1=T_2}
\tag{13}
\]
projects onto the **diagonal relation**
\[
T_1=T_2.
\]

It does not produce the direct sum
\[
\bigoplus_T
\{T_1=T_2=T\}.
\tag{14}
\]

To obtain (14) as an orthogonal scalar output one would need a transform in the common coordinate \(T\) itself before it is synthesized.

C05 does not provide such a transform.  Its \(\theta\)-phase is
\[
e(\theta T_1)\overline{e(\theta T_2)},
\]
so on the diagonal it becomes \(1\).

Equivalently, the common exact horizontal level is a **zero mode** after the equality projector is applied.

This is the same projection-order distinction seen elsewhere:
equality of two coordinates is not the same as orthogonality across their common value.

---

## 5. The q-column shift and exact horizontal level are related but not jointly orthogonal

For the fixed top p-row,
\[
t_{jk}=s_{ij}-s_{ik}.
\]

Modulo q, this determines the native column difference:
\[
t_{jk}
\equiv
C_j-C_k
\pmod q
\tag{15}
\]
up to the fixed orientation convention.

Thus exact \(t\) refines the native shift \(\tau\).

But the legal q-native additive Fourier variable resolves only
\[
\tau=t\bmod q,
\]
while the legal C05 row-carry variable resolves only the equality
\[
t_{\rm top}=t_{\rm bot}.
\]

The pair of existing transforms therefore still does **not** resolve the integer quotient
\[
\frac{t-\bar\tau}{q}.
\]

That quotient is exactly the horizontal CRT carry derivative which remains arbitrary in
\[
\texttt{c02-zero-curl-common-carry-profile-arbitrary-no-go.md}.
\]

---

## 6. Consequence for the carry-BSG route

The repository already proves a strong theorem for a supplied exact carry autocorrelation:

\[
\texttt{c08-cross-level-carry-bsg-dichotomy.md}.
\]

Near-maximal exact carry energy in one p-score residue plane forces either

1. an explicit affine reflection star; or
2. a large small-doubling set of **integer** pair-score carries.

That theorem remains valuable.

However, the current heavy-strip matching criticality supplies only:

- high additive energy of the **q-column residues**;
- or, more sharply, actual two-port mass concentrated on popular q-column shifts.

C05's equality projector does not convert that information into high additive energy of the common exact horizontal carry values.

Therefore the C08 exact-carry BSG dichotomy cannot yet be invoked on the strip by proof-order alone.

A new bridge must genuinely expose the common integer level/carry in the scalar or physical word operator.

---

## 7. What remains legitimate from C05

The C05 theorem is still exactly useful for its intended purpose:

- it proves that exact-level **equality** can be imposed before paired B09 without copying endpoints;
- its phase is a diagonal unitary gauge on one crossed transition;
- it removes exact-level equality as a placement obstruction in the old row-covariance chain.

The present checkpoint only rules out a stronger interpretation:

\[
\boxed{
\text{C05 equality Fourier}
\not\Rightarrow
\text{orthogonal direct sum over the common exact }t.
}
\tag{16}
\]

No contradiction exists between the two statements.

---

## 8. Updated exact-lift frontier

Combine:

- modular companion/root-private Young-critical no-go;
- weighted popular-shift stability;
- arbitrary common zero-curl carry profile;
- the present C05 common-\(t\) zero-mode audit.

The remaining strictness source must use a physical theorem that depends on the **actual integer lifts themselves**, not merely on a Fourier representation of their equality.

Concrete live options are:

1. show that physical cubic realizability of the regular dense popular-shift graph forces the common carry graph onto a bounded-degree characteristic-zero carrier;
2. prove a direct decorrelation theorem for the word distributions when the horizontal carry derivatives vary widely;
3. identify a genuine scalar coordinate whose value is the common exact horizontal level before the relevant squaring, rather than only its equality across the two p-rows.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
