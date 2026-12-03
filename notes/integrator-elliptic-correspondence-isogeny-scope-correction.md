# Integrator audit — bounded-degree elliptic correspondences do not automatically imply row isogeny

**Status: scope correction.**  
The pair-score \(j\)-invariant calculation and the bounded-degree **isogeny** sparsity theorem are valid as statements about isogenies.  The attempted extension from an arbitrary bounded-degree correspondence
\[
\Gamma\subset E_1\times E_2
\]
with generically finite projections to an isogeny \(E_1\to E_2\) is not valid without an additional hypothesis.

This matters for the current synchronized-strip inverse: a whole-book stability theorem may naturally produce a one-dimensional correspondence in a product of two elliptic pair-score rows, but such a curve need not be the graph of a morphism between the rows.

## 1. General countermechanism

Let \(E_1,E_2\) be two elliptic curves over an algebraically closed field, even non-isogenous.

Choose line bundles
\[
L_1\in\operatorname{Pic}^{d_1}(E_1),
\qquad
L_2\in\operatorname{Pic}^{d_2}(E_2),
\]
with fixed
\[
d_1,d_2\ge3.
\]
On
\[
A=E_1\times E_2
\]
the external tensor product
\[
L=p_1^*L_1\otimes p_2^*L_2
\]
is very ample.

A general divisor
\[
\Gamma\in|L|
\]
is smooth and irreducible by Bertini.  Its intersections with the two
fibres are
\[
\Gamma\cdot(E_1\times\{y\})=d_1,
\qquad
\Gamma\cdot(\{x\}\times E_2)=d_2.
\]
Consequently both projections
\[
\Gamma\to E_1,\qquad \Gamma\to E_2
\]
are finite of fixed positive degree.

This construction exists whether or not \(E_1\) and \(E_2\) are isogenous.

Therefore
\[
\boxed{
\text{fixed-degree correspondence with finite projections}
\not\Rightarrow
E_1\sim E_2.
}
\]

The normalization of \(\Gamma\) typically has genus \(>1\).  Its Jacobian may contain maps to both \(E_1\) and \(E_2\) without inducing any nonzero homomorphism \(E_1\to E_2\).

## 2. Correct isogeny statements

The following stronger conclusions are legitimate.

### Graph / degree-one projection

If one projection, say
\[
\pi_1:\Gamma\to E_1,
\]
has degree one and \(\Gamma\) is normal, then \(\Gamma\) is birational to
\(E_1\).  Since smooth projective genus-one curves admit no birational
singular ambiguity, the second projection gives a nonconstant morphism
\[
E_1\to E_2.
\]
After choosing origins this is a translation followed by an isogeny.

### Genus-one normalization

More generally, if the normalization \(\widetilde\Gamma\) has genus one and
both projections are nonconstant, then both \(E_1\) and \(E_2\) are
isogenous to \(\widetilde\Gamma\), hence to each other.

### Explicit graph-type equation

If a stability theorem produces a deterministic finite-valued map from one
row state to the other which is generically single-valued, then the graph
component is again in the preceding case.

These are the forms to which the \(j\)-invariant / modular-polynomial
sparsity theorem may be applied.

## 3. What remains valid from the C02 \(j\)-invariant theorem

For
\[
\kappa\ne0,
\qquad
E_\Lambda:\ X^3+Y^3+\kappa(X+Y)=\Lambda,
\]
the formula
\[
j(\Lambda)
=
-\frac{4096\kappa^6}
{\Lambda^2(16\kappa^3+27\Lambda^2)}
\]
is unchanged.

For every fixed \(D\), a fixed smooth row has only \(O_D(1)\) row partners
connected by an isogeny of degree at most \(D\).  Hence the total
bounded-degree **isogeny/graph-type** row-pair sector in one canonical CRT
matrix is \(O_D(pq^2)=n^{3+o(1)}\).

What is not proved is the same payment for arbitrary bidegree-\((d_1,d_2)\)
curves in \(E_{\Lambda_+}\times E_{\Lambda_-}\).

## 4. Correct synchronized frontier

C03 already identified the right object:
\[
\Gamma\subset
E_{\Lambda_+}\times E_{\Lambda_-}.
\]

The next algebraic inverse must establish additional structure on
\(\Gamma\), for example one of:

1. one projection has degree one / bounded fibre one after physical
   provenance is retained;
2. the normalization of \(\Gamma\) has genus one;
3. \(\Gamma\) is a coset of an elliptic subgroup in the product;
4. the exact companion/CRT equations force a graph-type component;
5. otherwise a general higher-genus correspondence has too few physical
   root-set points or too little word energy.

Only after such a step may the \(j\)-invariant isogeny sparsity be invoked.

## 5. Pure cubic

The scope correction is independent of the pure-cubic exception
\(\kappa=0\).  In that branch all smooth nonzero rows have \(j=0\), so even
graph-type isogeny sparsity does not distinguish row pairs.  The homogeneous
Fermat symmetry must be treated separately.

No scalar-eighth closure is claimed.
