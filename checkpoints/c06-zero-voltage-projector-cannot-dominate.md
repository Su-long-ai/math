# C06 checkpoint — zero-voltage projection cannot dominate the superlinear bad branch

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED route no-go by combining C08 normalization audit with C04/C01 exact monodromy theorems. Scalar eighth remains open.

C08 checkpoint 10 proves that the additive B04 voltage Fourier variable is
not automatically a physical projector in one endpoint-disjoint A01/A04
covariance atom.  The exact eight-endpoint fixture has
\[
v_+\ne v_-,
\qquad
v_++v_-\ne0,
\]
while both crossed B09 phases remain on the fully generic chart.

One possible repair is to split the physical problem into:

1. a true zero-voltage sector, where an actual projector exists;
2. a nonzero-voltage sector, to be treated separately.

This checkpoint records a sharp stress fact about that split:

> the nonzero-voltage sector is not an exceptional tail of the maximal
> superlinear branch.  On a superlinear physical chord carrier it is
> asymptotically dominant at the shortest genuine multi-level cycle scale.

Therefore a closure argument cannot obtain the missing \(p^{-1}\) merely by
projecting onto zero voltage and discarding or crudely counting the
complement.

---

## 1. Exact multi-level triangle voltage

For one ordered physical cubic chord
\[
c=(X,Y)
\]
put
\[
J=X-Y,
\qquad
W=P(X)-P(Y).
\]

For two chords \(c_i,c_j\), C04 checkpoint 16 identifies the role-switched
B04 edge contribution
\[
\Phi(c_i,c_j)
=
\frac{(W_i-W_j)(X_i-X_j)}{J_i-J_j}.
\]

For three chords with pairwise distinct gaps,
\[
\mathcal H(c_1,c_2,c_3)
=
\Phi(c_1,c_2)+\Phi(c_2,c_3)+\Phi(c_3,c_1)
\]
has the exact factorization
\[
\boxed{
\mathcal H
=
\frac{
\Delta_{XJ}\Delta_{JW}
}{
(J_1-J_2)(J_2-J_3)(J_3-J_1)
}.
}
\tag{1}
\]

Thus
\[
\mathcal H=0
\]
if and only if one of two explicit collinearities occurs:
\[
\Delta_{XJ}=0
\quad\text{or}\quad
\Delta_{JW}=0.
\]

This is a genuine non-coboundary invariant.

---

## 2. Zero voltage is sparse on every superlinear chord carrier

Let \(\mathcal C\) be a family of \(N\) distinct physical chords from an
\(n\)-point root set.

A line in the \((X,J)\)-plane contains at most \(n\) physical chords.
A line in the \((J,W)\)-plane contains at most \(3n\) physical cubic chords.

C04 checkpoint 16 therefore proves
\[
\#\{\text{zero-voltage or standard degenerate ordered triples}\}
\ll
N^2n+M^{o(1)}N^2.
\tag{2}
\]

If
\[
N\ge n^{1+\gamma-o(1)}
\]
for fixed \(\gamma>0\), then
\[
N^2n+M^{o(1)}N^2=o(N^3),
\]
so
\[
\boxed{
\#\{\text{clean ordered triples with }\mathcal H\ne0\}
=
N^3(1-o(1)).
}
\tag{3}
\]

Hence the zero-voltage sector has vanishing density inside the shortest
multi-level cycle family of a superlinear carrier.

---

## 3. The maximal A05 bad branch lies exactly in this regime

A05's maximal-band theorem gives, from a scalar power excess, one exact
nonzero \((p,t)\) cell whose selector thinnings retain
\[
N=n^{1+\gamma-o(1)}
\]
physical edges/chords for some fixed \(\gamma>0\), together with common
primitive determinant/lift data and a power-sized edge-disjoint rainbow
cycle packing.

Applying (3) to that retained carrier gives
\[
\boxed{
n^{3+3\gamma-o(1)}
}
\tag{4}
\]
clean role-switched triangles with nonzero multi-level voltage.

Therefore the power-counterexample branch does not collapse predominantly
onto the true zero-voltage projector.

---

## 4. Nonzero voltage also cannot concentrate on a bounded menu

C01 checkpoint
\`b31bfdd6a44f3f0a2b412fed5bdde0a93a4c221d\`
proves the aggregate fibre theorem:

> after fixing one physical boundary root \(X_1\), the other two chords, and
> one prescribed voltage \(H_0\), the closing gap \(J_1\) satisfies a genuine
> quartic; hence at most four closing chords exist.

Thus in an \(N\)-chord family every clean fixed
\[
(X_1,\mathcal H)
\]
cell has size at most
\[
4N^2.
\]

Combining with (3),
\[
\boxed{
\#\{(X_1,\mathcal H\ne0)\}
\ge
N^{1-o(1)}.
}
\tag{5}
\]

Since only \(n\) values of \(X_1\) occur,
\[
\boxed{
\#\{\mathcal H\ne0\}
\ge
N/n\cdot n^{-o(1)}
=
n^{\gamma-o(1)}.
}
\tag{6}
\]

So the superlinear branch is simultaneously:

- overwhelmingly nonzero-voltage;
- polynomially voltage-rich.

---

## 5. This still does not manufacture cancellation

Equation (6) must not be misread as
\[
\text{many voltage values}\Rightarrow\text{Fourier cancellation}.
\]

C08 checkpoint 10 proves precisely why that inference is invalid.
For an unconstrained physical voltage coordinate, Fourier synthesis
reconstructs the original sum and cancels the apparent \(p^{-1}\) energy
gain.

The correct conclusion is narrower:

\[
\boxed{
\text{zero-voltage projection alone cannot close the maximal bad branch.}
}
\tag{7}
\]

The nonzero-voltage branch requires a genuinely physical use of the return
germ / terminal path code, not merely support spread.

---

## 6. Existing local nonzero-voltage rigidity

C02 checkpoint 24 already proves a useful terminal theorem.

Fix:

- a physical path prefix;
- the closing graph pair \((D,C)\);
- a target multi-level voltage \(H\).

Then the closing edge obeys
\[
j(rq-c)=r(g-c).
\tag{8}
\]

If the right side is nonzero, \(j\) divides one fixed polynomial-height
integer and there are only \(M^{o(1)}\) possible gaps.  If it vanishes, the
companion divided difference equals the fixed graph divided difference, a
cubic norm layer with \(M^{o(1)}\) lifts.

Hence
\[
\boxed{
\text{prefix + closing graph pair + target voltage}
\Longrightarrow
M^{o(1)}
\text{ physical closing records}.
}
\tag{9}
\]

This remains true with varying closing exact level.

Thus the nonzero branch already has strong **local** rigidity.  What is
missing is aggregate common-boundary / return-code control, not another
fixed-voltage fibre theorem.

---

## 7. Route discriminator

The current voltage split is therefore:

### Zero voltage

A genuine additive projector is available, and C08 checkpoint 09 can place
the normalized spectral block across rows/exact levels with no replication
loss.

### Nonzero voltage

It is the dominant cycle geometry of a superlinear bad carrier.  It cannot
be discarded, and its voltage support cannot be converted into a \(p^{-1}\)
saving by Fourier normalization alone.

Its available structure is instead:

- nonidentity B04 return germ;
- quartic fixed-boundary voltage fibre;
- \(M^{o(1)}\) terminal closing fibre once the closing graph pair is fixed;
- globally rainbow A05 selector/cycle packings.

The next necessary theorem must make one of those **return-attached labels**
a genuine bounded-fibre Hilbert coordinate before positivity/absolute values.

---

## 8. Highest-value C06 successor

Stress the natural candidate:

> fix a common boundary, a bounded exact path code, and the nonzero
> multi-level voltage.  Does this determine the nonidentity return map up to
> \(M^{o(1)}\), so that a physical boundary fixed point has bounded
> multiplicity?

A counterexample would have to keep the same path code and nonzero leading
return coefficient while varying a lower return coefficient on a
polynomial-size physical family.

A proof would provide exactly the missing Route-B replacement for the fake
voltage projector.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
