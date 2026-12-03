# C04 checkpoint 82 — relative multi-anchor templates alone do not determine the partner source

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED dimension/typing no-go for a naive use of checkpoint 81. Scalar eighth remains OPEN.

Checkpoint 81 proves that for any fixed finite number of anchor leaves, a
near-critical star contains \(K^{1-o(1)}\) partner center-pairs realizing the
same finite **relative** one-port label template.

This is useful structure, but it does **not** by itself imply a bounded
partner-source fibre.

The reason is exact and simple.

For one physical source chord \(c\), the one-port map
\[
F_c(d)
=
\bigl(
Z(c,d),Q(c,d)
\bigr)
\in
G_q
=
\mathbf F_q\times\mathbf F_q^\times
\tag{1}
\]
is generically finite in the target chord \(d\): the all-boundary theorem
gives \(O(1)\) target residues for fixed \(c\) and fixed absolute
\((Z,Q)\).

But checkpoint 81 fixes only
\[
F_c(d_i)F_c(d_1)^{-1}=g_i,
\tag{2}
\]
not the absolute value
\[
F_c(d_1).
\]

Set
\[
b:=F_c(d_1)\in G_q.
\tag{3}
\]

Then the whole template is
\[
\boxed{
F_c(d_i)=g_i\,b.
}
\tag{4}
\]

Thus, after choosing

- the source chord \(c\) (two residue parameters);
- one base absolute label \(b\in G_q\) (two group parameters),

every target chord \(d_i\) has only \(O(1)\) choices.

So an arbitrary fixed number of relative anchors leaves a family of the same
four-dimensional parameter count
\[
(c,b).
\]

Increasing the number of relative anchor leaves does **not** reduce this
dimension.

Therefore:

\[
\boxed{
\text{CP81 relative templates}
\not\Rightarrow
\text{source recovery}
}
\tag{5}
\]
without one further constraint which couples the absolute group shift
\(b=a_f^{-1}\ell_{e_0}(s_1)\) to exact physical arithmetic.

---

## 1. Direct parameterization of the relative-template fibre

Fix relative template values
\[
g_1=1,\ g_2,\ldots,g_r\in G_q.
\]

Consider tuples
\[
(c;d_1,\ldots,d_r)
\]
satisfying
\[
F_c(d_i)F_c(d_1)^{-1}=g_i.
\tag{6}
\]

Introduce
\[
b=F_c(d_1).
\]

Then (6) is exactly the system
\[
F_c(d_i)=g_i b
\qquad
(1\le i\le r).
\tag{7}
\]

For fixed \((c,b)\), the all-boundary one-port theorem gives
\[
O_P(1)
\]
choices for every \(d_i\), hence
\[
O_P(1)^r
\]
target tuples.

Conversely every solution of (6) determines the pair \((c,b)\).

Thus the relative-template variety is a finite cover of the \((c,b)\)
parameter space on the live chart.

Its dimension is therefore generically
\[
\boxed{
\dim c+\dim b=2+2=4,
}
\tag{8}
\]
independent of \(r\).

---

## 2. The elementary unknown/equation count agrees

Without introducing \(b\), use

- source chord \(c\): 2 variables;
- \(r\) target chords \(d_i\): \(2r\) variables.

Total:
\[
2+2r.
\]

Each relative equality
\[
F_c(d_i)F_c(d_1)^{-1}=g_i
\]
contains two scalar conditions, for \(i=2,\ldots,r\).

So the expected dimension is
\[
2+2r-2(r-1)
=
\boxed4.
\tag{9}
\]

This matches the exact parameterization above.

No amount of fixed finite relative interpolation changes (9).

---

## 3. Why the book constraints do not yet fix the issue automatically

The heavy CRT book does impose extra physical provenance on the target
records, but those constraints currently live in different arithmetic
coordinates:

- fixed p-score rows;
- fixed literal exact vertical level \(h\);
- q-column / exact-score data;
- zero-curl lift structure.

The one-port relative label equations (6) are q-residue equations.

One may not simply subtract the p-row or exact-score dimensions from (9)
without an explicit CRT / characteristic-zero lifting theorem.

C01's determinant audit shows precisely why that step is nontrivial:
the naive two-prime determinant budget is below the required Hadamard
threshold.

So (8)--(9) are the correct local q-geometric dimension until exact-lift
data is actually inserted.

---

## 4. What would reduce the dimension

Any one of the following would be genuinely new:

1. **absolute shift control:** fix \(b=F_c(d_1)\), not merely its relative
   translates. Then the source remains 2-dimensional but all targets are
   finite over it;
2. **source-linked shift:** prove \(b\) is a bounded-degree function of the
   source center / exact score / lift jump. This removes two free group
   parameters;
3. **fixed exact target scores:** constrain each \(d_i\) to a fixed
   characteristic-zero pair-score curve. Then every target contributes one
   dimension rather than two, and sufficiently many anchors become
   overdetermined;
4. **cross-prime shared anchor:** add a genuinely independent arithmetic
   mark attached to the same physical target outputs.

Checkpoint 81 alone supplies none of these.

---

## 5. Compatibility with checkpoint 79

On the repeated-\(T_*\) branch, checkpoint 79 fixes

- the center-edge exact horizontal translation \(T_*\);
- the lift jump;
- the full anchor word \(W_0\);
- the final word label \(g_*=(H_*,\nu_*)\).

These constraints concern the **center pair / complete word**.

They do not yet determine the partner one-port absolute shift
\[
a_f
\]
appearing in checkpoint 81.

Indeed the full word label is shift-invariant:
the left factor \(a_f\) and right factor \(a_f^{-1}\) cancel.

So branch B still needs a theorem coupling \(a_f\) to the exact center
translation or target score data.

---

## 6. Correct successor

Do not increase \(r_L,r_R\) further expecting source interpolation.

The next useful object is the partner-dependent absolute group shift
\[
a_f.
\]

One must prove a physical relation of the form
\[
\boxed{
a_f
=
\mathcal A(
\text{exact center score/lift data}
)
}
\tag{10}
\]
with bounded-degree / bounded-fibre \(\mathcal A\), or prove that a broad
menu of \(a_f\) itself forces a paid exact carrier.

Equivalently, on the repeated-\(T_*\) branch, study the joint map
\[
f\mapsto
(T_*,d_*,a_f)
\]
rather than additional relative target samples.

A countermodel with arbitrary \(a_f\) at fixed exact \(T_*\) would show the
current spectral route is genuinely sharp.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
