# Integrator — rooted native split-product fibre is linear, and constant after one boundary root

**Status: PROVED physical fibre theorem on the nonzero native split-product sector. Scalar eighth remains OPEN.**

C01's native quartic rewrite shows that the critical difference-state projection is
\[
(\Delta C,\Delta A,\Delta B)
\longmapsto
(\Delta C,\Delta A\Delta B).
\]
Globally the record-to-difference map is a genuine autocorrelation replication and cannot be treated as free.

After the critical inverse fixes one physical center record \(q_*\), however, the difference coordinates become ordinary vertex labels of the outer record. On this rooted carrier the split-product projection has an additional rigid physical fibre theorem:

> Fix \(q_*\), one nonzero native label
> \[
> (c,w)=(\Delta C,\Delta A\Delta B),\qquad w\ne0.
> \]
> Then fixing any one prescribed physical root in any prescribed role of the outer record leaves only \(O_P(1)\) outer records. Consequently the complete rooted \((c,w)\)-fibre has size \(O_P(nM^{o(1)})\).

If a common-boundary port fixes one physical root of the outer record, the same fibre is only \(M^{o(1)}\).

This gives the exact sharp projection scale requested after the rooted difference-code Bessel relabelling.

## 1. Three-code notation

For a retained physical conditional record
\[
q=(x,y,z,w)
\]
use the alternate pair vertices
\[
U=(x,w),\qquad V=(y,z).
\]
On the first-prime record space,
\[
T(U)=T(V)=:C\pmod p,
\]
where
\[
T(a,b)=P(a)+P(b).
\]

Let
\[
A=\Phi(U),\qquad B=\Phi(V)
\]
be the two A01 pair potentials. Thus the native three-code is
\[
\mathfrak c(q)=(C,A,B).
\]

A01's pair-code theorem gives uniformly
\[
\boxed{
\#\{(a,b):T(a,b)=C_0,\ \Phi(a,b)=A_0\}\le 6
}
\tag{1}
\]
at residue level, with only the standard \(M^{o(1)}\) physical lifting factor.

Fix the center
\[
\mathfrak c(q_*)=(C_*,A_*,B_*).
\]

For an outer record \(s\), put
\[
c=C(s)-C_*,
\qquad
a=A(s)-A_*,
\qquad
b=B(s)-B_*.
\]
The native split-product label is
\[
(c,w),\qquad w=ab.
\]

## 2. Fix one outer-pair root

Fix
\[
(c,w),\qquad w\ne0,
\]
and prescribe the first outer root
\[
x=x_0.
\]

The target pair score is fixed:
\[
C(s)=C_*+c=:C_1.
\tag{2}
\]

Since
\[
T(x,w_0)=C_1,
\]
the mate \(w_0\) satisfies
\[
P(w_0)=C_1-P(x_0).
\]
For a cubic there are at most three residue possibilities:
\[
\boxed{\#w_0\le3.}
\tag{3}
\]

For each such outer pair \(U=(x_0,w_0)\), its potential
\[
A(s)=\Phi(U)
\]
is fixed.

Because
\[
w=(A(s)-A_*)(B(s)-B_*)\ne0,
\]
we have
\[
A(s)-A_*\ne0
\]
and therefore the inner potential is forced:
\[
\boxed{
B(s)
=
B_*+
\frac{w}{A(s)-A_*}.
}
\tag{4}
\]

The inner pair \(V=(y,z)\) now has both
\[
T(V)=C_1
\]
and the prescribed potential (4). By (1), it has at most six residue realizations.

Hence
\[
\boxed{
\#\{s:
(\Delta C,\Delta A\Delta B)=(c,w),\ x(s)=x_0\}
\le18.
}
\tag{5}
\]

Every exact-level, original-row, endpoint-disjoint, lift, B09, A02/B03 or role restriction only deletes candidates.

## 3. Any one of the four root roles works

The same argument applies if instead one fixes \(w\): the pair-score equation first recovers \(x\).

If one fixes an inner root \(y\) or \(z\), first use
\[
T(V)=C_1
\]
to recover its inner mate with at most three choices. Then \(B(s)\) is fixed; since \(w\ne0\), equation
\[
(A(s)-A_*)(B(s)-B_*)=w
\]
forces \(A(s)\), and (1) recovers the outer pair with at most six choices.

Therefore, for every prescribed physical root \(r_0\) and every prescribed root role,
\[
\boxed{
\deg_{r_0,\mathrm{role}}(c,w)
\le18M^{o(1)}.
}
\tag{6}
\]

This statement is independent of the target original score row.

## 4. Complete rooted fibre

Assign every target record to one fixed root role, say its first outer root.

There are only \(n\) physical root choices. Summing (6),
\[
\boxed{
\#\{s:
(\Delta C,\Delta A\Delta B)=(c,w)\}
\le
18nM^{o(1)}.
}
\tag{7}
\]

Thus a fixed center cannot send polynomially more than linear physical mass into one nonzero native split-product label.

This is sharp in scale relative to the known matching-type controls: no sublinear claim is made.

## 5. Fixed-boundary consequence

On a two-port/common-boundary carrier, after the finite role/orientation thinning, the prescribed physical boundary fixes one root in one prescribed role of the outer record.

Equation (6) therefore gives
\[
\boxed{
\text{fixed center + fixed boundary + fixed }(c,w\ne0)
\Longrightarrow
M^{o(1)}
\text{ outer records}.
}
\tag{8}
\]

No additional boundary-to-code copy map is introduced: the center and boundary are already genuine retained Hilbert coordinates in the C02/C04 two-port normal form.

## 6. Consequence for critical rooted books

Suppose the critical inverse gives one center \(q_*\) with
\[
K=|N(q_*)|
\]
outer records on the nonzero native sector.

Then (7) forces
\[
\boxed{
\#\{(\Delta C,\Delta A\Delta B)\}
\ge
\frac{K}{18nM^{o(1)}}.
}
\tag{9}
\]

At near-critical degree
\[
K=n^{2-\varepsilon-o(1)},
\]
this yields
\[
\boxed{
\#\text{ native split-product labels}
\ge
n^{1-\varepsilon-o(1)}.
}
\tag{10}
\]

More strongly, if a fixed-boundary port contains \(K_\beta\) outer records, then (8) gives
\[
\boxed{
\#\text{ split-product labels on that port}
\ge
K_\beta M^{-o(1)}.
}
\tag{11}
\]

So the fixed-boundary port is automatically rainbow, up to subpower multiplicity, in the actual native quartic label \((\Delta C,\Delta A\Delta B)\).

## 7. Scope and remaining obstruction

This theorem does **not** close the native quartic.

The full fixed-center book may still realize only the sharp linear-scale
\[
n^{1-o(1)}
\]
menu of split-product labels, with roughly \(n\) outer records per label. That is compatible with (7).

What is now excluded is any more severe projection collapse.

The live alternatives are therefore:

1. use the fixed-boundary constant-fibre form (8) inside the genuine character/common-boundary trace; or
2. classify the sharp linear-scale global fibres of (7), where one nonzero split-product label is reused across \(n^{1-o(1)}\) physical roots.

The latter is a genuine structured extremizer problem, not an artefact of the global difference-state copy map.

No scalar-eighth closure is claimed.


## 8. Hilbert-valued Bessel form

The fibre theorem has an exact operator consequence.

For the fixed center \(q_*\), let \(\mathcal S\) be any retained outer-record family on the nonzero product sector and let \(\mathcal H\) be an arbitrary auxiliary Hilbert space carrying all remaining physical data.

Define
\[
(\mathcal A_*F)(c,w)
=
\sum_{\substack{s\in\mathcal S:\
(\Delta C,\Delta A\Delta B)(s)=(c,w)}}
F(s),
\qquad w\ne0.
\tag{12}
\]

Every physical record has exactly one output label, while by (7) every output label has at most
\[
18nM^{o(1)}
\]
preimages. Cauchy inside each fibre and orthogonality between distinct labels give
\[
\boxed{
\|\mathcal A_*F\|_{\ell^2_{c,w}(\mathcal H)}^2
\le
18nM^{o(1)}
\|F\|_{\ell^2_s(\mathcal H)}^2.
}
\tag{13}
\]

Hence
\[
\boxed{
\|\mathcal A_*\|_{2\to2}
\le
n^{1/2+o(1)}.
}
\tag{14}
\]

This is the exact cost of the rooted native projection before a boundary root is fixed. It is a genuine square-root copy cost, not the unrestricted autocorrelation cost.

Now retain one prescribed physical root role, in particular the role supplied by a fixed two-port graph boundary. By (6), each \((c,w)\)-fibre has only \(18M^{o(1)}\) records. Therefore the boundary-refined analysis map obeys
\[
\boxed{
\|\mathcal A_{*,\beta}\|_{2\to2}
\le
M^{o(1)}.
}
\tag{15}
\]

Equations (13)--(15) remain valid for arbitrary Hilbert-valued coefficients containing the original reciprocal-row factors, B04/B09 phases, exact lifts and code decorations. No positivity is used.

## 9. Exact A03 character compatibility

Unlike the opposite-first-phase shortcut ruled out by
\[
\texttt{notes/integrator-a03-vs-opposite-first-phase-typing-no-go.md},
\]
the present label is the genuine A03 one.

On the rooted difference state,
\[
w=\Delta A\,\Delta B,
\]
while A03's centered-residue identity is
\[
\boxed{
W_\square=-\Delta A\,\Delta B=-w.
}
\tag{16}
\]

Therefore for every physical multiplicative character
\[
\boxed{
\chi(W_\square)=\chi(-1)\chi(w).
}
\tag{17}
\]

The factor \(\chi(-1)\) is a global unit. There is no character-typing ambiguity and no invented second Mellin coordinate.

Consequently, on the fixed-center fixed-boundary critical book, one may perform the **actual A03 multiplicative transform in \(w\)** after the Bessel relabelling (15) with no power loss.

This is precisely the setting in which the first-phase no-go is irrelevant: the correct scalar character coordinate itself is already a near-injective rooted vertex label.

## 10. Critical-book consequence

C08's critical-saturation theorem produces one fixed center \(q_*\) and one fixed ordered boundary \(\beta_*\). After the clean-core packing, one retains
\[
L=n^{1-\varepsilon-o(1)}
\]
walks whose non-core physical roots are pairwise disjoint.

On each deterministic port, outer records occurring in distinct retained walks are distinct; otherwise the repeated outer record would force non-core physical-root reuse (apart from the already-separated common-core roles).

Apply the boundary-refined fibre theorem (8), or equivalently (15), to either port. The outer-record labels
\[
(\Delta C,\Delta A\Delta B)
\]
therefore have multiplicity only \(M^{o(1)}\). Hence each clean-core port carries
\[
\boxed{
n^{1-\varepsilon-o(1)}
}
\tag{18}
\]
distinct **genuine A03 native labels**.

Thus critical saturation cannot produce a fixed-boundary clean-core book that is label-flat in the actual centered-residue coordinate.

What remains is the relative/two-port synthesis of these two near-rainbow native label sets under the same physical character; no single-port projection multiplicity remains.
