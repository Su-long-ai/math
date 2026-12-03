# C02 checkpoint — superlinear hard-level chord carriers force polynomially many multi-level voltage values

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED uniform voltage-level fibre + aggregate voltage diversity. Scalar eighth remains OPEN.

C04 checkpoint 16 proves the exact multi-level role-switch triangle voltage
\[
\mathcal H(c_1,c_2,c_3)
=
\Phi(c_1,c_2)+\Phi(c_2,c_3)+\Phi(c_3,c_1),
\]
where for an ordered physical chord
\[
c=(X,Y),\qquad J=X-Y,\qquad W=P(X)-P(Y),
\]
\[
\Phi(c_i,c_j)
=
\frac{(W_i-W_j)(X_i-X_j)}{J_i-J_j}.
\]

It also proves that a superlinear physical chord family contains
\(N^3(1-o(1))\) clean triangles with nonzero voltage.

The remaining aggregate question was whether those triangles could still
collapse onto only a few nonzero voltage values.

They cannot.

For every fixed clean ordered pair \((c_1,c_2)\) and every prescribed
voltage \(H_0\), there are at most
\[
\boxed{4n}
\]
physical choices of \(c_3\).

Consequently a clean chord family of size \(N\) has at most
\[
O(N^2n)
\]
triangles on any one voltage value, and every superlinear family
\[
N\ge n^{1+\gamma-o(1)}
\]
realizes at least
\[
\boxed{n^{\gamma-o(1)}}
\]
distinct nonzero multi-level B04 voltage values.

This is a genuine value-diversity theorem, stronger than mere
non-coboundary.

---

## 1. Fix the first two chords and parameterize the third

Let
\[
P(T)=aT^3+bT^2+cT+d,\qquad a\ne0.
\]

Fix two ordered physical chords
\[
c_i=(X_i,Y_i),\qquad
J_i=X_i-Y_i,\qquad
W_i=P(X_i)-P(Y_i),
\qquad i=1,2.
\]

Work on the clean triangle chart:
\[
X_1\ne X_2,
\qquad
J_1\ne J_2.
\tag{1}
\]
For the endpoint-disjoint triangles supplied by C04 checkpoint 16,
both conditions are automatic.

Write the third chord as
\[
c_3=(X,Y),
\qquad
J=X-Y,
\qquad
Y=X-J,
\]
so
\[
W=P(X)-P(X-J).
\tag{2}
\]

For one prescribed scalar \(H_0\), impose
\[
\mathcal H(c_1,c_2,c_3)=H_0.
\tag{3}
\]

The denominators in the clean chart are
\[
J_1-J_2,\qquad J_2-J,\qquad J-J_1.
\]

---

## 2. Clearing denominators gives a genuine quartic in the third gap

Multiply (3) by
\[
(J_1-J_2)(J_2-J)(J-J_1).
\]

Using
\[
W=P(X)-P(X-J)
\]
and expanding only as a polynomial in \(J\), the resulting equation has
degree exactly four.

Its leading coefficient is
\[
\boxed{
a(J_1-J_2)(X_1-X_2).
}
\tag{4}
\]

A direct way to see the \(J^4\) term is:

- \(W=P(X)-P(X-J)\) has leading \(aJ^3\) as a polynomial in \(J\);
- only the two terms involving the third chord can contribute degree four
  after the remaining linear denominator is cleared;
- their top-degree terms combine to
  \[
  a(J_1-J_2)(X_1-X_2)J^4.
  \]

The prescribed value \(H_0\) contributes only degree two after the common
denominator is cleared, so it cannot affect (4).

By (1) and \(a\ne0\), the leading coefficient is nonzero.

Therefore, for every fixed value of the first root
\[
X\in A,
\]
equation (3) has at most four values of \(J\), hence at most four values
\[
Y=X-J.
\]

The physical condition \(Y\in A\), endpoint-disjointness, and the exclusions
\[
J\ne J_1,J_2
\]
only delete candidates.

Thus:
\[
\boxed{
\#\{c_3\in A^2:
\mathcal H(c_1,c_2,c_3)=H_0\}
\le4n
}
\tag{5}
\]
for every fixed clean ordered pair \(c_1,c_2\).

No finite-field reduction, generic coefficient condition, or divisor loss
is used.

---

## 3. Uniform one-voltage triangle bound

Let
\[
\mathcal C
\]
be a family of \(N\) distinct ordered physical chords.

Restrict to clean ordered triples:
- six physical endpoints distinct;
- pairwise distinct chord gaps \(J_i\);
- the already-standard exact-score degeneracies removed.

Fix one voltage value \(H_0\).

Choose the first two chords in at most
\[
N^2
\]
ways.  Equation (5) leaves at most \(4n\) physical third chords.

Hence
\[
\boxed{
\#\{(c_1,c_2,c_3)\in\mathcal C^3:
\text{clean},\ \mathcal H=H_0\}
\le4N^2n.
}
\tag{6}
\]

In particular the same estimate holds for every nonzero \(H_0\).

---

## 4. Polynomial voltage diversity in every superlinear chord family

C04 checkpoint 16 gives
\[
\#\{\text{clean nonzero-voltage ordered triples}\}
=
N^3(1-o(1))
\tag{7}
\]
whenever
\[
N\ge n^{1+\gamma-o(1)}
\]
for fixed \(\gamma>0\).

Let
\[
\mathcal V(\mathcal C)
=
\{
\mathcal H(c_1,c_2,c_3)\ne0:
(c_1,c_2,c_3)\text{ clean}
\}.
\]

By (6),
\[
N^3(1-o(1))
\le
4N^2n\,|\mathcal V(\mathcal C)|.
\]

Therefore
\[
\boxed{
|\mathcal V(\mathcal C)|
\ge
\frac{N}{4n}(1-o(1)).
}
\tag{8}
\]

For
\[
N\ge n^{1+\gamma-o(1)},
\]
this becomes
\[
\boxed{
|\mathcal V(\mathcal C)|
\ge
n^{\gamma-o(1)}.
}
\tag{9}
\]

So a superlinear chord carrier cannot be voltage-flat even after allowing
the nonzero voltage value to vary.

---

## 5. Apply to the current C08/A05 hard exact level

C03 checkpoint 44 proves that the same C08 hard exact level \(t_*\) contains
an A05 physical carrier with
\[
N=n^{1+\delta-o(1)}
\]
distinct row-coloured physical graph chords, after the primitive-determinant
and lifted-shift refinements.

Apply (9) to that chord family.

The hard level therefore contains
\[
\boxed{
n^{\delta-o(1)}
}
\tag{10}
\]
distinct nonzero multi-level role-switch B04 voltage values, realized by
clean six-root chord triangles.

This conclusion uses the same physical carrier selected from the scalar
obstruction; no new prime, level, or artificial support is introduced.

---

## 6. Relation to B03/C06 short-theta nonconstancy

C06's fixed-boundary long-turn decoder isolates the remaining local theorem:
a fixed return invariant should be nonconstant on the retained refined
turn-code component, or its constant components should be classified.

Equation (10) proves a complementary aggregate fact:

\[
\boxed{
\text{on the canonical hard-level carrier, the all-unity voltage has
polynomial value support globally.}
}
\]

Thus any failure of local short-theta nonconstancy cannot be explained by a
globally constant or subpower voltage menu.  It must come from how the
common-boundary/path selector partitions the already value-rich chord
carrier.

This sharply types the remaining loss as a **selector concentration**
problem, not an invariant-existence problem.

---

## 7. Weighted corollary

Let \(m(c)\ge0\) be weights on a clean chord family and put
\[
M_1=\sum_c m(c),\qquad
m_{\max}=\max_c m(c).
\]

For one fixed clean pair \(c_1,c_2\) and one voltage \(H_0\), (5) gives
\[
\sum_{\substack{c_3:\mathcal H=H_0}}m(c_3)
\le
4n\,m_{\max}.
\tag{11}
\]

Therefore the weighted mass of one voltage level is bounded by
\[
\boxed{
\sum_{\substack{c_1,c_2,c_3\\
\text{clean},\ \mathcal H=H_0}}
m(c_1)m(c_2)m(c_3)
\le
4n\,m_{\max}M_1^2.
}
\tag{12}
\]

This may be inserted after the exact reciprocal-row/root weights are
identified; no claim is made here that \(m_{\max}\) already has the final
scalar exponent.

---

## 8. Exact successor

Combine the polynomial voltage diversity (10) with the common-boundary
theta extraction.

The next falsifiable statement is now narrower:

> a common-boundary short-theta selector drawn from the C08/A05 carrier
> cannot concentrate all of its polynomially many arms/turn codes into
> \(n^{o(1)}\) of the \(n^{\delta-o(1)}\) available multi-level voltage
> values, unless it lies on one of the explicit
> \(\Delta_{XJ}=0\) or \(\Delta_{JW}=0\) line geometries.

If this selector-retention theorem holds, B03 anchor-augmented hypersurface
avoidance and C06's fixed-boundary decoder give the required nonconstant
return invariant on the short theta.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
