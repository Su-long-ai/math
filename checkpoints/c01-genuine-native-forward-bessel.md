# C01 checkpoint — genuine native \((\gamma,\chi)\) forward Bessel from a fixed-center score/product mass cap

**Status: PROVED type-safe one-sided Bessel theorem for the actual A01 native character. Scalar eighth remains OPEN at the remaining source synthesis.**

The false shortcut
\[
\chi((\Delta A)(\Delta B))
\stackrel?=
\text{vertex gauges}\times
\chi(\lambda_+\lambda_-)
\]
is not needed to obtain one forward \(n^{-1}\) gain.

There is a direct theorem in the **actual native A01 variables**.

Fix one physical source record
\[
q
\]
with genuine three-code
\[
(C_q,A_q,B_q).
\]
Fix one target score plane
\[
D\in\mathbf F_p
\]
and one nonzero native product label
\[
c\in\mathbf F_p^\times.
\]

Then the total genuine target mass of records \(d\) satisfying
\[
\boxed{
C_d=D,
\qquad
(A_d-A_q)(B_d-B_q)=c
}
\tag{1}
\]
is
\[
\boxed{
\ll n^{-1+o(1)}.
}
\tag{2}
\]

Consequently the already-present additive frequency \(\gamma\) and the one
physical multiplicative character \(\chi\) give the Hilbert-valued forward
estimate
\[
\boxed{
\frac1{p(p-1)}
\sum_{\gamma,\chi}
\sum_q b_q
\left\|
\sum_d
b_d\,
e_p\!\bigl(-\gamma(C_d-C_q)\bigr)
\chi\!\bigl((A_d-A_q)(B_d-B_q)\bigr)
h_{q,d}
\right\|^2
\le
n^{-1+o(1)}
\sum_{q,d}b_qb_d\|h_{q,d}\|^2.
}
\tag{3}
\]

Here \(h_{q,d}\) is arbitrary Hilbert-valued physical decoration, and the
sum is restricted to the live nonzero-product branch.  The same estimate
holds after deleting the principal or quadratic character; restricting a
nonnegative average only improves it.

This is a genuine forward-replication theorem for the **native** character,
with no B09 phase substitution and no edge-label direct sum.

---

## 1. Target record coordinates

Write the target conditional record as
\[
d=((u,v),(u',v'))
\]
with both original chords in the same first-prime row
\[
P(u)-P(v)=P(u')-P(v')=:h.
\tag{4}
\]

Under the A01 four-root ordering
\[
(u,v,u',v'),
\]
its three-code is
\[
\boxed{
C_d=P(u)+P(v')=P(v)+P(u'),
}
\tag{5}
\]
\[
\boxed{
A_d=\phi(u)+\phi(v'),
\qquad
B_d=\phi(v)+\phi(u').
}
\tag{6}
\]

The equality of the two expressions in (5) is exactly (4).

Let
\[
U=(u,v'),
\qquad
V=(v,u')
\]
be the outer and inner same-sign pair vertices.  Then
\[
T(U)=T(V)=C_d,
\]
\[
\Phi(U)=A_d,
\qquad
\Phi(V)=B_d.
\]

---

## 2. Fixed \((q,D,c)\) has only \(O(n)\) target records

Assume (1).

Choose the first physical root
\[
u\in A.
\]
There are at most \(n\) choices.

The equation
\[
T(U)=P(u)+P(v')=D
\tag{7}
\]
fixes
\[
P(v')=D-P(u).
\]
For a cubic there are at most three residue values of \(v'\); on the usual
injective first-prime root core there is at most one.  We keep the uniform
degree-three bound.

Once \(u,v'\) are fixed, the outer potential
\[
A_d=\phi(u)+\phi(v')
\]
is fixed.

Because
\[
c\ne0,
\]
equation (1) implies
\[
A_d-A_q\ne0
\]
and hence fixes the inner potential:
\[
\boxed{
B_d
=
B_q+\frac{c}{A_d-A_q}.
}
\tag{8}
\]

The remaining ordered inner pair
\[
V=(v,u')
\]
therefore satisfies the two prescribed pair-code equations
\[
\boxed{
T(V)=D,
\qquad
\Phi(V)=B_d.
}
\tag{9}
\]

A01's genuine \((T,\Phi)\) pair-code theorem gives at most
\[
\boxed{6}
\tag{10}
\]
ordered residue pairs \(V\).

Thus
\[
\boxed{
\#\{d:\text{(1) holds}\}
\le
18n
}
\tag{11}
\]
at residue level.

The standard \(M/p=M^{o(1)}\) literal-lift convention gives
\[
\boxed{
\#\{\text{physical }d:\text{(1)}\}
\le
n^{1+o(1)}.
}
\tag{12}
\]

Endpoint-disjointness, exact-level, row, A02/B03 and role restrictions only
thin this set.

The same proof works in reverse after swapping source and target.

---

## 3. Insert the true row-normalized atom mass

Every physical conditional target record carries
\[
\boxed{
b_d=\frac1{n^2N_{g(d)}}
\le n^{-2}.
}
\tag{13}
\]

Therefore (12) immediately gives
\[
\boxed{
\sup_{q,D,c\ne0}
\sum_{\substack{
d:\\ C_d=D,\\
(A_d-A_q)(B_d-B_q)=c
}}
b_d
\le
n^{-1+o(1)}.
}
\tag{14}
\]

This is the exact weighted cell cap needed for character Bessel.

Notice that no target original row is fixed.  The estimate already sums
**all target rows**.

---

## 4. Native character Bessel on one score plane

Fix \(q\) and \(D\).  For arbitrary Hilbert vectors \(h_{q,d}\), define
\[
F_{q,D}(\chi)
=
\sum_{d:C_d=D}
b_d
\chi\!\bigl((A_d-A_q)(B_d-B_q)\bigr)
h_{q,d}.
\tag{15}
\]

Average over the complete multiplicative character group.  Orthogonality
gives
\[
\frac1{p-1}\sum_\chi
\|F_{q,D}(\chi)\|^2
=
\sum_{c\ne0}
\left\|
\sum_{\substack{d:C_d=D\\W(q,d)=c}}
b_dh_{q,d}
\right\|^2.
\tag{16}
\]

Cauchy with measure \(b_d\) and (14) yield
\[
\boxed{
\frac1{p-1}\sum_\chi
\|F_{q,D}(\chi)\|^2
\le
n^{-1+o(1)}
\sum_{d:C_d=D}
b_d\|h_{q,d}\|^2.
}
\tag{17}
\]

No cardinality of the character support or original-row support appears.

---

## 5. Additive Parseval supplies the score-plane direct sum legally

Now define
\[
F_q(\gamma,\chi)
=
\sum_d
b_d
e_p\!\bigl(-\gamma(C_d-C_q)\bigr)
\chi(W(q,d))
h_{q,d}.
\tag{18}
\]

The factor
\[
e_p(\gamma C_q)
\]
is a source unit.

Additive Parseval in the **already-existing** A01 score coordinate gives
\[
\frac1p\sum_\gamma
\|F_q(\gamma,\chi)\|^2
=
\sum_D
\left\|
\sum_{d:C_d=D}
b_d\chi(W(q,d))h_{q,d}
\right\|^2.
\tag{19}
\]

Apply (17) to every \(D\), then sum \(D\):
\[
\boxed{
\frac1{p(p-1)}
\sum_{\gamma,\chi}
\|F_q(\gamma,\chi)\|^2
\le
n^{-1+o(1)}
\sum_d b_d\|h_{q,d}\|^2.
}
\tag{20}
\]

Finally multiply by the source mass \(b_q\) and sum \(q\).  This is (3).

---

## 6. Exact scope

What is proved:

- one full factor \(n^{-1+o(1)}\) against **arbitrary forward target
  replication**;
- the actual native product character is used, not a B09 surrogate;
- all target original rows are already summed;
- \(\gamma\)-orthogonality is legal because \(C_d\) is an original
  vertex-attached A01 coordinate;
- arbitrary later physical labels may remain inside \(h_{q,d}\).

What is **not** proved:

- a second independent \(n^{-1}\) factor;
- the final coherent source synthesis;
- scalar-eighth closure.

The same \((\gamma,\chi)\) pair is already used in (3), so a symmetric
second application cannot simply be multiplied as an independent gain.

---

## 7. Relation to the recoupling no-go

The recoupling checkpoint proves that
\[
W_\square/(\lambda_+\lambda_-)
\]
is not separable in the two original record vertices.

Equation (3) bypasses that obstruction completely.  It performs Bessel in
the **native** labels \((C,W_\square)\) before any attempt to identify a
B09/cofactor phase.

Thus the remaining source-synthesis problem is now sharply separated from
the false phase-typing shortcut.

---

## 8. Successor

Insert (3) into the fixed-\((\gamma,\chi)\) row-pair coherence-book
factorization.

The next question is now one-sided and explicit:

> after native forward Bessel has paid all target replication, can the
> source-side coherent row-pair synthesis be transferred through the
> legitimate row-to-cofactor analysis map without undoing the
> \(n^{-1}\) gain?

If not, the first source synthesis map whose norm exceeds \(M^{o(1)}\) is
the exact remaining obstruction.

No global STATUS.md / HANDOFF.md edit is made.
