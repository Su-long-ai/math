# C08 checkpoint — fixed-center critical book has a clean-core packing or a new repeated-root fan

**Status: PROVED combinatorial successor to the critical-saturation inverse. Scalar eighth remains OPEN.**

Continue from
\`checkpoints/c08-critical-saturation-fixed-center-book.md\`.

Critical matching-cover saturation produces one fixed center record \(q_*\),
one fixed ordered physical boundary \(\beta_*=(a_*,b_*)\), and a family
\[
\mathscr W
\]
of actual retained cross-code two-port B04 walks with
\[
\boxed{
|\mathscr W|
\ge
n^{2-2\varepsilon-o(1)}.
}
\tag{1}
\]

Because the center record and ordered boundary are fixed, all walks share a
fixed finite set of physical roots.  Call this allowed common core
\[
\mathcal C_0.
\]
It contains the center-record roots and the fixed graph-boundary roots,
with duplicate roles removed.

For a walk \(W\in\mathscr W\), let
\[
R(W)
=
\operatorname{Phys}(W)\setminus\mathcal C_0
\]
be its **additional** physical root set.

Every two-edge B04 walk has bounded length, so
\[
|R(W)|\le k_0
\]
for one absolute constant \(k_0\).

Then, with
\[
L:=|\mathscr W|,
\]
one of the following holds:

1. **new repeated-root fan:** some physical root
   \(z\notin\mathcal C_0\) belongs to at least
   \[
   L^{1/2}
   \]
   walks;

2. **clean-core packing:** there is a subfamily
   \[
   \mathscr W'\subset\mathscr W
   \]
   of size at least
   \[
   \frac{L^{1/2}}{k_0}
   \]
   such that
   \[
   R(W)\cap R(W')=\varnothing
   \qquad(W\ne W').
   \]

Using (1), both alternatives have polynomial scale
\[
\boxed{
n^{1-\varepsilon-o(1)}.
}
\tag{2}
\]

Thus the critical line cannot hide in arbitrary cross-arm root overlap.
After the fixed center/boundary core is factored out, it yields either a
power-large new rooted fan or a power-large packing which is physically
root-disjoint outside the explicitly allowed common core.

---

## 1. Abstract bounded-set packing lemma

Let \(\mathscr F\) be a finite family of sets, each of cardinality at most
\(k_0\).  Put
\[
L=|\mathscr F|.
\]

Fix the threshold
\[
\Lambda=L^{1/2}.
\]

If some element belongs to at least \(\Lambda\) members of \(\mathscr F\),
we are in the repeated-element branch.

Otherwise every element belongs to fewer than \(\Lambda\) members.

Run the greedy algorithm:

- choose one remaining set \(S\);
- retain it;
- delete every remaining set meeting \(S\);
- repeat.

One chosen \(S\) contains at most \(k_0\) elements.  Each such element lies
in fewer than \(\Lambda\) family members.  Therefore one greedy step deletes
fewer than
\[
k_0\Lambda
\]
sets.

If \(M\) sets are retained, the deleted sets partition the original family,
so
\[
L< M k_0\Lambda.
\]

Hence
\[
\boxed{
M\ge\frac{L}{k_0\Lambda}
=
\frac{L^{1/2}}{k_0}.
}
\tag{3}
\]

The retained sets are pairwise disjoint.

---

## 2. Apply to the fixed-center book

Take
\[
\mathscr F=\{R(W):W\in\mathscr W\}.
\]

If a root
\[
z\notin\mathcal C_0
\]
lies in \(L^{1/2}\) or more walks, then
\[
\boxed{
\#\{W\in\mathscr W:z\in\operatorname{Phys}(W)\}
\ge
n^{1-\varepsilon-o(1)}.
}
\tag{4}
\]

This is a genuinely new repeated-root concentration: \(z\) is not one of
the roots forced by fixing the center or graph boundary.

Otherwise (3) gives a subfamily \(\mathscr W'\) with
\[
\boxed{
|\mathscr W'|
\ge
n^{1-\varepsilon-o(1)}
}
\tag{5}
\]
such that distinct walks have no common physical root outside
\(\mathcal C_0\).

All exact labels survive thinning:

- original exact level \(t\);
- same center record \(q_*\);
- same ordered physical boundary \(\beta_*\);
- opposite C02 ports;
- cross-code inequality;
- first-prime provenance;
- B04 multilevel voltage;
- B09 quotient phase;
- original reciprocal-row weights.

No new projection or Fourier variable is introduced.

---

## 3. Why this is the correct root-privacy statement

The common core \(\mathcal C_0\) cannot be deleted by a packing argument:
its roots occur in every walk by construction.

Therefore the correct conclusion is **not**
“the walks are pairwise root-private.”

It is
\[
\boxed{
\operatorname{Phys}(W)\cap\operatorname{Phys}(W')
\subseteq
\mathcal C_0
\qquad(W\ne W').
}
\tag{6}
\]

This distinction matters because the standard C08 common-boundary theta
allows only its own prescribed common roles.  Any later theta/return
application must either:

- treat the fixed center core as part of the rooted state and prove the
  relevant germ/fibre theorem with that core frozen; or
- transform the clean-core packing to a carrier whose only shared physical
  roots are the allowed graph boundaries.

The present checkpoint makes no automatic identification between those two
settings.

---

## 4. Repeated-root branch is now sharply typed

In branch (4), the repeated root is outside every forced common role.

The finite path-role menu lets us further pigeonhole one exact slot in which
\(z\) occurs, losing only a constant factor.  Hence there is a fixed
non-core path role containing \(z\) in
\[
n^{1-\varepsilon-o(1)}
\]
walks.

This is the correct input for the next arithmetic/rooted audit:

> determine whether that role pins one outer covariance record up to
> \(M^{o(1)}\), or whether the repeated root can move through many records.
> In the first case the opposite port forms a huge fixed-edge/record book;
> in the second case one obtains a genuine large physical root load on the
> exact level.

No claim that the walk count itself equals the number of distinct outer
records is made here.

---

## 5. Clean-core branch is the right return-germ input

In branch (5), the only physical reuse between different walks is the
explicit finite common core.

Therefore every additional-root conflict parameter is zero on the retained
family.

This is substantially cleaner than the original saturated book and is the
natural input for a **fixed-core** version of the C08/C01 return-germ
decoder:

- freeze the common center/boundary core;
- vary only the pairwise-disjoint outer roots;
- ask whether one prescribed composite germ / fixed-order return
  coefficient has \(M^{o(1)}\) fibre across the family.

If that fixed-core germ fibre is subpower, (5) immediately forces
polynomially many distinct exact return colours while preserving the
critical-scale provenance.

That is the highest-value successor on this branch.

---

## 6. Verdict

Critical matching-cover saturation now has the durable physical chain
\[
\boxed{
\text{critical ratio}
\Rightarrow
\text{fixed-center fixed-boundary book}
\Rightarrow
\begin{cases}
\text{new non-core repeated-root fan},\\
\text{clean-core packing}.
\end{cases}
}
\]

Both outputs have size
\[
n^{1-\varepsilon-o(1)}.
\]

So the edge-uniform critical line has been converted into explicit rooted
physical structure.  What remains is arithmetic, not ambient cardinality.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
