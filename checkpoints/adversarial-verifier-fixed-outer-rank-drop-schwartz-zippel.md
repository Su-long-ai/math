# Adversarial verifier — global Schwartz--Zippel cut for the fixed-outer center rank-drop carrier

**Status:** new proved global occupancy theorem for the modular Jacobian critical locus. It supersedes the need to exactify the rank-drop congruence to an integer equation.

The fixed-outer center map on a live role chart is
\[
\Phi_{d_1,d_2}(X,j_1,j_2)
=
(C,Z,Q),
\]
with actual target chords
\[
d_1=(A,V),\qquad d_2=(B,W).
\]

Main proves that its Jacobian is generically nonzero. The verifier specialization
\[
\kappa=1,\qquad
(A,V)=(11,7),\qquad
(B,W)=(13,9)
\]
gave a denominator-cleared center polynomial of degree \(28\), with \(2619\)
terms, irreducible over \(\mathbf Q\). In particular the **universal**
denominator-cleared Jacobian numerator is not the zero polynomial.

That nonvanishing is enough for a global finite-field count.

## 1. Universal cleared Jacobian polynomial

Fix the original cubic \(P\), hence the fixed depressed parameter \(\kappa\).

Write the rational coordinates of the center map as
\[
Z=Z_n/Z_d,\qquad Q=Q_n/Q_d.
\]

Using polynomial derivative rows
\[
R_Z=Z_d\nabla Z_n-Z_n\nabla Z_d,
\qquad
R_Q=Q_d\nabla Q_n-Q_n\nabla Q_d,
\]
define
\[
\mathcal F
=
\det(\nabla C,R_Z,R_Q).
\tag{1}
\]

After clearing the fixed rational coefficients of \(P\),
\[
\boxed{
\mathcal F
\in
\mathbf Z[X,j_1,j_2,A,V,B,W]
}
\tag{2}
\]
has bounded degree depending only on \(P\).

The explicit degree-28 specialization proves
\[
\boxed{\mathcal F\not\equiv0\text{ over }\mathbf Q.}
\tag{3}
\]

Hence, outside a finite set of primes depending only on \(P\),
\[
\mathcal F\not\equiv0\pmod p.
\tag{4}
\]

Every live-chart rank-drop point satisfies
\[
\mathcal F\equiv0\pmod p.
\tag{5}
\]

The zero set of \(\mathcal F\) may also contain denominator-degenerate points;
that only enlarges the set being counted below.

## 2. Return to the seven actual roots

The center gaps are not synthetic variables. Write
\[
j_1=X-Y_1,
\qquad
j_2=X-Y_2,
\]
where
\[
X,Y_1,Y_2,A,V,B,W
\]
are the seven actual root coordinates before applying \(P\).

Substitute:
\[
\widetilde{\mathcal F}
(X,Y_1,Y_2,A,V,B,W)
=
\mathcal F
(X,X-Y_1,X-Y_2,A,V,B,W).
\tag{6}
\]

The change
\[
(X,Y_1,Y_2)
\longleftrightarrow
(X,j_1,j_2)
\]
is invertible linear. Therefore
\[
\boxed{
\widetilde{\mathcal F}\not\equiv0.
}
\tag{7}
\]

So the physical rank-drop raw carrier lies in one fixed nonzero
bounded-degree hypersurface in the **seven original root variables**.

## 3. Weighted Schwartz--Zippel for an arbitrary root set

Let
\[
A\subset[1,M]\cap\mathbf Z,
\qquad |A|=n.
\]

Reduce \(A\) modulo \(p\). Let
\[
\lambda_p
=
\max_{r\in\mathbf F_p}
\#\{a\in A:a\equiv r\pmod p\}.
\]
Trivially
\[
\boxed{
\lambda_p\le 1+\frac Mp.
}
\tag{8}
\]

We use the following weighted product-set form of Schwartz--Zippel.

> If \(F\in\mathbf F_p[x_1,\ldots,x_k]\) is nonzero of degree at most \(D\),
> and a residue multiset has total weight \(n\) and point weights at most
> \(\lambda\), then
> \[
> \sum_{F(x_1,\ldots,x_k)=0}
> w(x_1)\cdots w(x_k)
> \le
> C_D\,\lambda n^{k-1}.
> \tag{9}
> \]

A short induction proves (9). View \(F\) as a polynomial in \(x_k\).
For prefixes on which it is nonzero, the final variable has at most \(D\)
roots and therefore weighted mass at most \(D\lambda\). Prefixes on which
all coefficients vanish lie in the zero set of one nonzero coefficient
polynomial; apply the induction hypothesis and then sum the unrestricted
last-variable mass \(n\).

Apply (9) with \(k=7\) to \(\widetilde{\mathcal F}\). We obtain
\[
\boxed{
\#\left\{
(x,y_1,y_2,a,v,b,w)\in A^7:
\widetilde{\mathcal F}\equiv0\pmod p
\right\}
\ll_P
\left(1+\frac Mp\right)n^6.
}
\tag{10}
\]

This count is for the original integer root tuples, including residue
collisions.

## 4. Critical old-prime scale

On the historical critical branch
\[
p\asymp M\asymp n^2.
\]
Then
\[
\lambda_p=O(1),
\]
so
\[
\boxed{
\#\{\text{physical rank-drop raw seven-root tuples}\}
\ll_P n^6.
}
\tag{11}
\]

The unrestricted seven-root ambient has size \(n^7\). Thus the entire
Jacobian critical carrier has a genuine full-power saving
\[
\boxed{n^{-1}}
\tag{12}
\]
before any finer arithmetic is used.

This does **not** require lifting
\[
\mathcal F\equiv0\pmod p
\]
to
\[
\mathcal F=0
\]
over the integers.

That earlier exactification concern is unnecessary for raw occupancy.

## 5. Exceptional charts are also polynomial carriers

The rational formulas have finitely many standard denominator/role
degeneracies. Each is given by a fixed bounded-degree polynomial equation in
the same physical variables, for example a zero chord gap or a vanished
literal denominator.

Every nontrivial such equation has the same weighted Schwartz--Zippel bound
\[
O_P((1+M/p)n^6).
\tag{13}
\]

There are only \(O_P(1)\) charts.

Therefore the union of:

- Jacobian rank drop;
- denominator-degenerate charts;
- role-degenerate polynomial charts

still costs
\[
\boxed{
O_P((1+M/p)n^6)
}
\tag{14}
\]
at the raw seven-root level, after discarding only identities that are
structurally true on the whole physical family.

## 6. What this changes in the fixed-outer frontier

The generic branch already had bounded fiber for fixed
\[
(C,Z,Q)
\]
and hence for the legal native state
\[
(\tau,Z,Q).
\]

The only previous concern was that physical roots might concentrate on the
rank-drop hypersurface.

Equation (10) gives a global answer:

> they may concentrate there, but only on a carrier with one full Cartesian
> power fewer than the seven-root ambient, uniformly for arbitrary \(A\).

Thus the fixed-outer center map now has a clean global dichotomy:

1. **generic:** bounded \((\tau,Z,Q)\) center fibre;
2. **critical/degenerate:** raw physical carrier
   \[
   O_P((1+M/p)n^6).
   \]

At \(p\asymp M\), the critical carrier is \(O_P(n^6)\).

## 7. Remaining composition question

No scalar-eighth closure is claimed from (11).

The remaining task is purely a normalization/weight comparison:

- determine whether the current fixed-outer positive/signed source can place
  more than target-scale reciprocal-row mass on an \(n^6\) raw seven-root
  carrier;
- if not, the fixed-outer rank-drop branch is paid;
- if yes, identify which repeated-root / row-weight multiplicities destroy
  the raw \(n^{-1}\) saving.

The algebraic classification of the degree-28 surface is no longer the first
task.

## 8. Verifier verdict

**PROVED**

\[
\boxed{
\text{fixed-outer rank-drop raw occupancy}
\ll_P
(1+M/p)n^6.
}
\]

**CORRECTION TO THE EARLIER VERIFIER FRONTIER**

It is unnecessary to exactify the modular Jacobian equation before counting
physical roots. Weighted finite-field Schwartz--Zippel applies directly.

**LIVE SUCCESSOR**

Push the \(n^{-1}\) raw occupancy saving through the exact original
\(1/(N_gN_h)\) and outer-record normalization.

No unrestricted scalar theorem is claimed.
