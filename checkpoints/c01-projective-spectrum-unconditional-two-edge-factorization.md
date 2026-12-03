# C01 checkpoint — projective branch spectrum removes every nonunit degeneracy from two-edge full-correspondence factorization

**Status: PROVED unconditional on the live unit-branch chart
\(B_i\ne0,\alpha_i\ne0\). Scalar eighth remains OPEN.**

This supersedes the finite/nonzero/simple-spectrum restriction in the previous
checkpoint.

For one physical B04 edge the canonical unit branch at infinity is always
simple on
\[
B=\alpha-1\ne0,
\]
because the nonunit quadratic has value
\[
Q(1)=3B\ne0.
\]

The other two branch multipliers should be treated **projectively**:
\[
\{\mu_+,\mu_-\}\subset\mathbf P^1.
\]
They may

- collide;
- contain \(0\);
- contain \(\infty\).

None of these creates an infinite shape fibre.

The projective nonunit spectrum determines the edge shape
\[
(\alpha,L)
\]
with absolute multiplicity at most three on the live chart.

For a prescribed full two-edge exact correspondence, it is enough to recover
the **second factor** from this projective spectrum.  Its spectrum is visible
inside the composite correspondence by composing every second-edge branch
with the first edge's canonical unit branch.  Once the second factor is
known, the first factor's canonical unit germ is obtained by exact
composition with the inverse second unit germ, and C01's one-simple-branch
rigidity recovers the first shape.

Consequently:
\[
\boxed{
\text{one prescribed full two-edge exact B04 correspondence}
\Longrightarrow
O_P(1)\text{ ordered shape factorizations}
}
\tag{1}
\]
on the complete live unit chart, including

- the universal unit-Jacobian divisor \(R=0\);
- zero nonunit multiplier;
- infinite nonunit multiplier;
- repeated nonunit multiplier.

Together with the fixed-shape exact-edge divisor theorem,
\[
\boxed{
\#\{\text{physical length-two paths with one prescribed full exact
correspondence}\}
\le M^{o(1)}
}
\tag{2}
\]
globally over graph endpoints.

Thus the shortest theta is automatically polynomially rainbow in its **full
exact two-edge correspondence**.  No post-theta hypersurface avoidance is
needed for this colour.

---

## 1. Projective multiplier divisor of one edge

Use
\[
B=\alpha-1\ne0,
\]
\[
A_1=(L+\alpha)^2-L^2-1,
\]
\[
A_2=(L+\alpha)^3-L^3-1.
\]

The leading branch equation is
\[
(\mu-1)Q(\mu)=0,
\]
\[
Q(\mu)
=
A_2(\mu-1)^2
+3A_1(\mu-1)
+3B.
\tag{3}
\]

The unit root \(\mu=1\) is separate because
\[
Q(1)=3B\ne0.
\]

The remaining degree-two divisor of \(Q\) on \(\mathbf P^1\) is the
projective nonunit spectrum.

---

## 2. Finite spectrum: explicit cubic recovery

If
\[
A_2\ne0,
\]
both nonunit roots are finite, with multiplicity allowed.

Put
\[
s=\mu_++\mu_-,
\qquad
q=\mu_+\mu_-.
\]

Then
\[
s=\frac{2A_2-3A_1}{A_2},
\qquad
q=\frac{A_2-3A_1+3B}{A_2}.
\]

Because \(B\ne0\),
\[
q+1-s=\frac{3B}{A_2}\ne0.
\]

Therefore
\[
u:=\frac{A_1}{B}
=
\frac{2-s}{q+1-s},
\]
\[
v:=\frac{A_2}{B}
=
\frac{3}{q+1-s}.
\]

As proved in the preceding checkpoint,
\[
L=\frac{B(u-B-2)}{2(B+1)}
\tag{4}
\]
and \(B\) satisfies
\[
\boxed{
B^3+4B^2+(3u^2-4v+6)B+6u-4v=0.
}
\tag{5}
\]

Thus the spectrum leaves at most three live shapes.

This proof includes

- \(q=0\), i.e. a zero nonunit multiplier;
- repeated roots of \(Q\).

No nonzero/simple hypothesis is needed.

---

## 3. One projective root at infinity

Suppose
\[
A_2=0,
\qquad
A_1\ne0.
\]

Then
\[
Q(\mu)=3A_1(\mu-1)+3B
\]
has projective spectrum
\[
\{\infty,\mu_0\},
\]
where
\[
\mu_0=1-\frac{B}{A_1}.
\]

Hence the spectrum determines
\[
u:=\frac{A_1}{B}
=
\frac1{1-\mu_0},
\qquad
v:=\frac{A_2}{B}=0.
\]

Equations (4)--(5) apply verbatim with \(v=0\), again leaving at most three
live shapes.

---

## 4. Double projective root at infinity

If
\[
A_2=A_1=0,
\]
the projective nonunit divisor is
\[
\{\infty,\infty\}.
\]

Now
\[
u=v=0.
\]
Equation (5) becomes
\[
B(B^2+4B+6)=0.
\]

The live chart has \(B\ne0\), so there are at most two possible values of
\(B\), and (4) gives \(L\).

Thus even the double-infinity spectrum has absolute shape fibre.

Combining Sections 2--4:
\[
\boxed{
\text{one projective nonunit multiplier divisor}
\Longrightarrow
\#\{(\alpha,L)\}\le3
}
\tag{6}
\]
on \(B\ne0,\alpha=B+1\ne0\).

---

## 5. Why only the second factor spectrum is needed

Let
\[
E_2\circ E_1
\]
be the prescribed full exact two-edge composition.

The first factor \(E_1\) has its canonical unit branch
\[
F_{1,0}(W)=W+O(W^{-2}),
\]
which maps infinity to infinity with multiplier one.

Take **any** projective branch of the second factor \(E_2\) at infinity.
Compose it after \(F_{1,0}\).

Its projective leading multiplier is unchanged.

Therefore the entire projective nonunit spectrum of \(E_2\) occurs as a
submultiset of the projective branch divisor of the prescribed composite
correspondence.

The composite has fixed bounded algebraic degree, so it has only \(O(1)\)
projective branch multipliers above source infinity.  There are therefore only
\(O(1)\) candidate degree-two submultisets for the nonunit spectrum of
\(E_2\).

By (6), these yield only \(O(1)\) candidate second-edge shapes.

This argument works for \(0\), \(\infty\), and repeated projective
multipliers because the first unit branch is a genuine local isomorphism at
infinity.

---

## 6. Recover the first factor from the composite unit germ

Fix one candidate shape of \(E_2\).

Its exact canonical unit branch germ
\[
F_{2,0}
\]
is now completely determined by the fixed cubic, fixed nonzero level, and
the shape.

Inside the prescribed full composite relation, choose any branch germ with
multiplier one which is compatible with the unit-unit composition.  There
are only \(O(1)\) multiplier-one composite branches, so this introduces
only a finite menu.

For each such candidate
\[
F_{21,0},
\]
the first factor unit germ is forced:
\[
\boxed{
F_{1,0}
=
F_{2,0}^{-1}\circ F_{21,0}.
}
\tag{7}
\]

C01's one-simple-branch theorem proves that one prescribed nonzero simple
unit germ recovers the physical shape
\[
(\alpha_1,L_1)
\]
uniquely on the live chart.

Thus every candidate second factor and every candidate composite unit branch
give at most one first-edge shape.

This proves (1).

No multiplier spectrum of the first factor has to be visible separately.

---

## 7. Physical fibre and shortest-theta consequence

For one fixed live shape and one fixed nonzero exact level, the exact-edge
divisor theorem gives only
\[
M^{o(1)}
\]
physical edge realizations globally over endpoints.

Since (1) gives only \(O(1)\) shape pairs,
\[
\boxed{
\#\{\text{physical length-two paths realizing one prescribed full exact
composite correspondence}\}
\le M^{o(1)}.
}
\]

Now let a common-boundary shortest theta contain
\[
L=n^{\chi-o(1)}
\]
root-private length-two arms.

No post-selection deletion is needed: by (2), one full exact correspondence
colour occurs on at most \(M^{o(1)}\) arms.  Therefore the theta realizes
\[
\boxed{
n^{\chi-o(1)}
}
\]
distinct full exact two-edge correspondence colours automatically.

This conclusion includes arms lying on the unit four-jet ramification
divisor \(R=0\).

---

## 8. What this closes and what remains

This closes the **local factorization/proof-order obstruction** for the
shortest theta.

It does **not** yet say that two different full correspondences have
different canonical unit composite germs.  Distinct correspondences can in
principle share one branch germ while differing on another branch.

Therefore the next B04 question is no longer factorization:

> how many shortest-theta arms can share one selected exact branch germ
> (especially the canonical all-unity germ) while their full exact
> correspondences are distinct?

Equivalently, classify the common-branch locus of two different two-edge
correspondences.

A bound here would turn the automatic full-correspondence rainbow theorem
into the selected-branch return nonidentity required by the all-unity
short-theta route.

No global STATUS.md or HANDOFF.md edit is made.
