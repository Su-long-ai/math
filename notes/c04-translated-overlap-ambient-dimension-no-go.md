# C04 checkpoint 87 — ambient translated one-port overlap is generically two-dimensional

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED local-geometry no-go. Scalar eighth remains OPEN at synchronized-strip / exact-lift incidence inside the translated correspondence.

Checkpoint 86 corrects the absolute-shift typing:

- the numerical value \(a_f\) is not itself a sixth source coordinate;
- the real information is that one value \(a_f\) supports a near-linear translated overlap of physical one-port label sets.

There is one further necessary correction.

Even a **large translated overlap** does not, by local cubic geometry alone, force the two center pairs onto a source-alignment locus.

For a fixed live center pair \(e\), let
\[
F_e(d)
=
\ell_e(d)
\in
G_q
=
\mathbf F_q\times\mathbf F_q^\times
\tag{1}
\]
denote the genuine all-boundary one-port relative label of a moving target chord \(d\).

The completed C08 all-boundary theorem says
\[
\boxed{
F_e(d)=g
\Longrightarrow
O_P(1)
\text{ live target chord residues}
}
\tag{2}
\]
for every prescribed live label \(g\), outside the already-separated finite exceptional lanes.

Hence
\[
F_e:\mathbf A^2\dashrightarrow G_q
\]
is a generically finite dominant rational map on every live two-dimensional target-chord component.

Now fix two center pairs
\[
e_0,\qquad f
\]
and an arbitrary group translation
\[
a\in G_q.
\]

The translated correspondence
\[
\mathcal X_{e_0,f,a}
=
\{
(d,d'):
F_{e_0}(d)
=
a\,F_f(d')
\}
\tag{3}
\]
is generically a **two-dimensional** variety.

More precisely, after restricting both maps to finite covers of a common dense open subset of \(G_q\), (3) is a finite cover of that two-dimensional open set.

Therefore
\[
\boxed{
\dim \mathcal X_{e_0,f,a}=2
}
\tag{4}
\]
for generic live source data and every translation \(a\) whose translated open images meet.

So a polynomial number of translated target pairs is completely compatible with generic source pairs.

The CP73 near-linear overlap becomes restrictive only because both targets are required to come from the **same synchronized exact-\(h\) CRT strip**, with its fixed p-rows, q-columns, companions, root privacy and integer lift sequence.

This identifies the exact next object:

\[
\boxed{
\mathcal X_{e_0,f,a}
\cap
(\mathcal B\times\mathcal B),
}
\tag{5}
\]
where \(\mathcal B\) is the physical synchronized strip.

The P0 is a strip-incidence theorem, not another source-curve resultant.

---

## 1. The all-boundary map is generically finite

Fix a live ordered center pair \(e=(r,r')\) and one port.

Its two source chords are fixed.

For a moving physical target chord
\[
d=(z,w),
\]
the genuine relative label is
\[
F_e(d)
=
\left(
\zeta(c_r,d)-\zeta(c_{r'},d),
\frac{\theta(c_{r'},d)}{\theta(c_r,d)}
\right)
\tag{6}
\]
up to the fixed orientation convention.

C08/C02 prove the all-boundary fibre bound:
for fixed \(F_e(d)=g\), there are only \(O_P(1)\) live target chord residues across all boundary roots.

Thus the generic fibre dimension is zero.

The domain has dimension two.

Therefore the image has dimension two:
\[
\dim \overline{F_e(\mathbf A^2)}=2.
\tag{7}
\]

The target group
\[
G=\mathbf A^1\times\mathbf G_m
\]
is irreducible of dimension two.

A closed irreducible subset of \(G\) with the same dimension is all of \(G\). Hence
\[
\boxed{
F_e
\text{ is dominant and generically finite.}
}
\tag{8}
\]

No stronger statement such as birationality is needed.

---

## 2. Two dominant finite maps have a two-dimensional equality correspondence

Let
\[
F_0:=F_{e_0},
\qquad
F_1:=F_f.
\]

Choose dense opens
\[
U_0,U_1\subset G
\]
over which
\[
F_0^{-1}(U_0)\to U_0,
\qquad
F_1^{-1}(U_1)\to U_1
\]
are finite.

Translation by
\[
a=(A,M)\in G
\]
is the algebraic automorphism
\[
T_a(Z,Q)
=
(Z+A,MQ).
\tag{9}
\]

The common label open is
\[
U
=
U_0\cap T_a(U_1).
\tag{10}
\]

Whenever the live charts are nonempty, \(U\) is a dense open subset of \(G\).

Over \(U\), the correspondence (3) is the fibre product
\[
F_0^{-1}(U)
\times_U
F_1^{-1}(T_a^{-1}U).
\tag{11}
\]

Both maps to \(U\) are finite, so (11) is finite over \(U\).

Hence
\[
\boxed{
\dim \mathcal X_{e_0,f,a}
=
\dim U
=
2.
}
\tag{12}
\]

This is the exact geometric reason that translated one-port overlap is not rare in the ambient target space.

---

## 3. Finite-field interpretation

Over a large good field \(\mathbf F_q\), a geometrically irreducible two-dimensional component of bounded degree has the natural
\[
q^2+O_P(q^{3/2})
\]
point scale after standard Lang--Weil hypotheses.

The physical repository does **not** need this asymptotic for the theorem above.

The point is only the exponent:

\[
\boxed{
\text{ambient translated correspondence has surface scale, not curve scale.}
}
\tag{13}
\]

Therefore an overlap of size
\[
K^{1-o(1)}
\]
with
\[
K\ll q^2
\]
cannot by itself force an algebraic common component in the **source variables**.

The targets have enough ambient freedom to realize such incidences generically.

---

## 4. Why this does not contradict bounded point fibres

Equation (2) says:

> after fixing the **label value**, target multiplicity is \(O(1)\).

Checkpoint 87 concerns a different count:

> allow the common label value to range over a two-dimensional set.

For each label \(g\), there are \(O(1)\) choices of \(d\) and \(O(1)\) choices of \(d'\), but there are \(q^2\)-scale possible \(g\)'s.

Thus
\[
\#\mathcal X_{e_0,f,a}(\mathbf F_q)
\]
can naturally be \(q^2\)-scale while every individual label fibre remains bounded.

This is exactly analogous to C08's all-boundary relative-Sidon no-go:
finite point fibres do not imply low energy or sparse translated intersections.

---

## 5. Where the real arithmetic restriction enters

CP73 does not choose arbitrary \(d,d'\in\mathbf F_q^2\).

Both targets must come from one synchronized physical strip
\[
\mathcal B
=
\{R_C:C\in J\}
\]
with:

1. one exact nonzero level \(h\);
2. two fixed original p-rows;
3. distinct q-columns \(C\);
4. exact companion chords;
5. root privacy;
6. exact integer pair scores
   \[
   S_C=a+b_C+pqL_C.
   \]

Therefore the true overlap is
\[
\boxed{
\mathcal X_{e_0,f,a}
\cap
(\mathcal T_{\mathcal B}\times\mathcal T_{\mathcal B}),
}
\tag{14}
\]
where
\[
\mathcal T_{\mathcal B}
\subset\mathbf A^2
\]
is the selected target-chord projection of the strip.

This set has only \(K\) physical points, not a full \(q^2\)-surface.

Near-criticality says (14) nevertheless has
\[
K^{1-o(1)}
\]
incidences.

That is the genuine rigidity statement to exploit.

---

## 6. Consequence for the absolute-shift frontier

The following implications are now ruled out:

\[
\text{popular }a_f
\Longrightarrow
\text{source alignment by bounded-degree local elimination},
\tag{15}
\]
and
\[
\text{large translated label overlap}
\Longrightarrow
\text{common algebraic target curve}.
\tag{16}
\]

Both are false at the ambient two-dimensional level.

The only viable next theorem must use **strip arithmetic**, for example:

### A. Strip-incidence expansion

Show that for a synchronized exact-\(h\) strip with a sufficiently wild lift sequence,
\[
|\mathcal X_{e_0,f,a}\cap(\mathcal B\times\mathcal B)|
\le
K^{1-\delta}
\tag{17}
\]
uniformly outside a paid exact carrier.

### B. Near-linear overlap forces lift structure

If
\[
|\mathcal X_{e_0,f,a}\cap(\mathcal B\times\mathcal B)|
\ge
K^{1-o(1)},
\tag{18}
\]
then the exact lift graph
\[
C\mapsto L_C
\]
has low-complexity finite differences / low doubling / a bounded-degree characteristic-zero relation on a large subset.

### C. Exact carrier extraction

Eliminate the target chord variables together with the exact score equations
\[
P(x)+P(y)=S_C,
\qquad
P(x')+P(y')=S_C-h
\]
and the fixed p-row conditions, obtaining a nonzero characteristic-zero resultant involving the two strip columns participating in (3).

---

## 7. Relation to the three terminal broad-carry branches

This no-go makes the current routing cleaner.

### Parallel boundary

The fixed boundary pair samples (3) at one physical target pair. That alone cannot constrain the source; the large word reservoir behind the carry must still be retained.

### Rainbow nonzero holonomy

A bounded cycle couples several copies of (14), so target variables are no longer independent. This remains a promising place where elimination can become zero-dimensional and produce a characteristic-zero resultant.

### Rainbow zero holonomy

Checkpoint 85 shows the present packing count is below the generic BSG threshold. A strip-incidence amplification such as (18) is exactly the extra ingredient needed before additive-energy machinery becomes legal.

---

## 8. Verdict

\[
\boxed{
\text{ambient translated overlap is generically large;}
\quad
\text{only synchronized exact-lift sampling can make it rigid.}
}
\]

The current P0 should therefore be stated as:

> prove a near-linear-incidence inverse for a synchronized exact-\(h\) CRT strip inside the two-dimensional translated label correspondence (3).

No additional local one-port fibre, source Jacobian, or relative-anchor interpolation can solve that problem.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
