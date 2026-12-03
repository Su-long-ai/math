# C01 checkpoint — finite-field two-port geometry admits linear constant-label fibres

**Status: PROVED finite-field route-killer / second-prime necessity. Scalar eighth remains OPEN.**

The synchronized CRT frontier asks whether the genuine two-port label
\[
F(r)=(Z(r),Q(r))
\in
\mathbf F_p\times\mathbf F_p^\times
\]
itself can force strict relative-label energy on a polynomial physical book.

Main checkpoint \`dec6f6b...\` proves that after adding the native center score
\(C(r)\), the map
\[
r\longmapsto(C(r),Z(r),Q(r))
\]
has generic rank three.

That theorem actually implies a strong negative control for any
**one-prime / finite-field** strictness argument.

For the pure cubic on the retained prime class, there are fixed target
chords and a fixed nonzero exact center level for which one single
two-port label \((Z,Q)\) is carried by
\[
\gg p
\]
live physical center residues with
\[
\gg p
\]
distinct native scores \(C\).

Thus the two-port q-geometry alone allows maximally coherent
constant-label families.  Any successful strictness theorem on the CRT
heavy strip must use the *second-prime p-row / integer CRT provenance*,
not merely root privacy, distinct \(C\), or generic rank of
\((C,Z,Q)\).

---

## 1. Pure cubic retained prime class

Take
\[
P(x)=x^3
\]
and a prime
\[
p\equiv11\pmod{12}.
\]

Then
\[
p\equiv2\pmod3,
\]
so the cube map
\[
x\mapsto x^3
\]
is a bijection of \(\mathbf F_p\).

Fix one nonzero exact/residue center level
\[
t_0\ne0.
\]

Use the same center variables as the generic-rank theorem:
\[
c_1=(X,X-j_1),
\qquad
c_2=(X,X-j_2).
\]

The fourth center root \(X_2\) is determined uniquely by
\[
X_2^3
=
t_0-X^3+(X-j_1)^3+(X-j_2)^3.
\tag{1}
\]

Hence every live triple
\[
(X,j_1,j_2)
\]
has a unique completed same-level four-root center record.

Delete the bounded-degree bad charts:

- \(j_1j_2(j_1-j_2)=0\);
- repeated center roots;
- source/target root aliases;
- zero denominators in the physical voltage or quotient phase;
- zero physical quotient phases.

The deleted set has
\[
O_P(p^2)
\]
points.

Therefore the live domain has
\[
\boxed{
p^3-O_P(p^2)
}
\tag{2}
\]
center triples.

---

## 2. Generic rank gives bounded \((C,Z,Q)\) fibres

Main checkpoint \`dec6f6b...\` proves that for every fixed rational cubic,
and in particular for the pure cubic,
\[
\Phi:(X,j_1,j_2)\mapsto(C,Z,Q)
\]
has generic rank three.

After clearing denominators, all coordinates have fixed bounded degree.

Hence outside

- the denominator bad set;
- the Jacobian rank-drop hypersurface;

the fibres of
\[
\Phi
\]
have absolute bounded size
\[
O_P(1)
\tag{3}
\]
by Bézout.

The critical/bad set has
\[
O_P(p^2)
\]
\(\mathbf F_p\)-points by the elementary degree bound.

Combining with (2), the generic live locus contains
\[
p^3-O_P(p^2)
\]
points and therefore attains at least
\[
\boxed{
c_Pp^3
}
\tag{4}
\]
distinct triples
\[
(C,Z,Q)
\]
for all sufficiently large retained primes.

---

## 3. Pigeonhole over the two-port label

There are only
\[
p(p-1)<p^2
\]
possible two-port labels
\[
(Z,Q).
\]

For one label \(g=(Z,Q)\), let
\[
\mathcal C_g
=
\{C:
(C,Z,Q)
\text{ is attained on the generic live locus}\}.
\]

Equation (4) gives
\[
\sum_g |\mathcal C_g|
\gg_P
p^3.
\]

Therefore some single physical two-port label
\[
g_*
=
(Z_*,Q_*)
\]
satisfies
\[
\boxed{
|\mathcal C_{g_*}|
\gg_P
p.
}
\tag{5}
\]

For every
\[
C\in\mathcal C_{g_*}
\]
choose one corresponding live center record.

This gives a physical residue family
\[
\mathcal B_*
\]
with
\[
\boxed{
|\mathcal B_*|
\gg_P p,
}
\tag{6}
\]
such that

- every center has the same fixed nonzero exact level \(t_0\);
- every center lies on the live generic B04/B09 chart;
- the native scores \(C(r)\) are pairwise distinct;
- every center has the same genuine two-port label
  \[
  F(r)=g_*.
  \]

---

## 4. Relative-label energy is maximally coherent

For
\[
r,r'\in\mathcal B_*,
\]
\[
F(r)F(r')^{-1}
=
e_G
\]
is the identity relative label.

Therefore
\[
\boxed{
E_G(F(\mathcal B_*))
=
|\mathcal B_*|^4.
}
\tag{7}
\]

This is the largest possible relative-label energy.

So no theorem of the form
\[
E_G(F(\mathcal B))
\le
|\mathcal B|^{4-\eta}
\]
for all live same-level finite-field two-port books can follow from

- genericity of the B04/B09 chart;
- fixed exact level;
- distinct native score \(C\);
- the rank-three theorem for \((C,Z,Q)\).

The rank-three theorem is completely consistent with (7): fixing
\((Z,Q)\) leaves a one-dimensional fibre, and \(C\) varies along it.

---

## 5. Concrete exact regressions

The companion experiment

\[
\text{\`experiments/c01_constant_two_port_label_fibre.py\`}
\]

uses the exact repository formulas for

- physical voltage \(\zeta\);
- B09 quotient phase \(\theta\);
- two-port
  \[
  Z=-\zeta_1+\zeta_2,
  \qquad
  Q=\theta_2/\theta_1;
  \]
- pure-cubic exact-level completion.

With
\[
t_0=1,
\qquad
d_1=(11,7),
\qquad
d_2=(13,9),
\]
it gives:

### \(p=59\)
- live centers: \(125129\);
- largest fixed-\((Z,Q)\) fibre: \(63\);
- distinct \(C\)-values in that fibre: \(36\);
- a greedy fully root-disjoint subfamily of size \(9\).

### \(p=107\)
- largest fixed-\((Z,Q)\) fibre: \(124\);
- distinct \(C\)-values in that fibre: \(84\);
- a greedy fully root-disjoint subfamily of size \(18\).

The numerical root-private extraction is evidence only; the theorem
(5)--(7) does not require it.

---

## 6. What this does and does not refute

This checkpoint **does refute** any proposed P0 strictness theorem whose
hypotheses use only the q-native finite-field center geometry.

In particular, the following are insufficient:

- adding the center score \(C\) as a deterministic tag;
- distinct \(C\)-values;
- generic finite fibres of \((C,Z,Q)\);
- one-prime root/denominator cleanups.

This checkpoint does **not** construct a full original CRT heavy strip.

The canonical scalar carrier has additional data:

- two fixed original p-rows;
- unique CRT cells;
- exact integer lifts/carries;
- the second-prime score congruences;
- global row/column matching geometry.

Those constraints are absent from the one-prime family above.

Therefore the correct interpretation is:

\[
\boxed{
\text{second-prime CRT arithmetic is essential for any remaining strictness.}
}
\tag{8}
\]

---

## 7. Consequence for the cross-prime carrier route

A large fixed-\((Z,Q)\) fibre is naturally a bounded-degree curve over
\(\mathbf F_q\).

The cross-prime incidence theorem
\`339b34e...\` pays sufficiently rich **exact characteristic-zero**
bounded-degree carriers.

But a modular \((Z,Q)\)-fibre is not automatically such an exact carrier.

Thus the next theorem must genuinely use the frozen p-row/CRT data to
upgrade one of the following:

1. a rich modular constant-label fibre
   \[
   \Longrightarrow
   \]
   an exact bounded-degree carrier;
2. or a rich modular fibre is incompatible with the fixed p-row pair /
   integer-curl structure.

Without that cross-prime upgrade, the q-geometry admits the maximal
coherence model (7).

---

## 8. Updated successor

Do not try to prove another one-prime two-port anti-Sidon theorem.

On one canonical root-private CRT heavy strip, retain simultaneously:

- fixed p-row pair;
- exact q-level \(h\);
- integer CRT lift/curl;
- physical two-port label \((Z,Q)\).

Then prove a **cross-prime stability theorem**:

> if one \((Z,Q)\)-cell contains more than the square-root carrier threshold,
> either its physical centers lie on an exact bounded-degree carrier paid by
> \`339b34e\`, or the fixed p-row/CRT constraints force a power saving in the
> cell occupancy.

That is the first remaining route which excludes the actual finite-field
countermodel above.
