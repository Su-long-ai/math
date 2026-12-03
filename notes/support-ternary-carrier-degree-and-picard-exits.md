# Ternary fixed-total carriers: a menu-free degree and twisted-cubic exit

Take a fixed monic depressed cubic \(f(U)=U^3+\kappa U\), \(\kappa\in\mathbb Z\). Model one true star of a positive four-root level by
\[
  f(x_0)+f(x)+f(y)+f(z)=K,\qquad T=K-f(x_0),
\]
where \(x_0,x,y,z\) are literal roots, and put
\[
  S_T:\quad X^3+Y^3+Z^3+\kappa(X+Y+Z)W^2=T W^3
  \quad\text{in }\mathbb P^3 .
\]
Use a fixed positive tail so every actual pair score is nonzero, and \(K>0\). The bounds below are uniform in \(K,T\) at polynomial height for the fixed cubic; the list of exceptional \(T\)'s in the nonpure case is independent of the root set.

**Carrier exit.** At fixed \(K\), all true quadruples whose companion triple lies on a geometrically integral \(\mathbb Q\)-defined curve in \(S_T\) of projective degree **not a multiple of 3**, or on a **nonplanar degree-three** such curve, cost only \(nM^\epsilon\). The same is true of any supported **nonconstant polynomial chart of maximal degree at most five** in the sufficiently large positive tail. There is no bound on the number or heights of such eligible carriers, and the chart and its roots need not be supplied in advance of the anchor. A fixed-degree geometric curve with more than \(d^2\) different true rational points is automatically included in the descent step: distinct Galois conjugates of a curve of degree \(d\) have at most \(d^2\) common points by a general projection and Bézout.

Indeed in each covered case either \(f(Z)-T\) has a rational (hence integer) root \(r\), or \(T\) is on a finite fixed exceptional list. The first case gives an actual ordinary sum \(x_0+r\mid f(x_0)+f(r)=K\), with \(x_0+r\ne0\); the product follows from the sum and score. Thus there are \(M^\epsilon\) possible \(x_0\)'s, even though \(r\) need not belong to the source. A fixed \(T\) on the second list gives at most three \(x_0\)'s. For any given \(x_0\), choose one of its true companion roots and complete by the positive binary-score divisor estimate, giving \(nM^\epsilon\) in all. This pays the corresponding *original* eighth-moment part at \(n^5M^\epsilon\) without summing an adaptive menu: at each exact \(K\) multiply by the number \(r_4(K)\) of unrestricted true partner quadruples, and use \(\sum_K r_4(K)=n^4\).

For a general fixed integer cubic \(P(U)=aU^3+bU^2+cU+d\), the affine change \(V=3aU+b\) gives \(27a^2P(U)=V^3+(9ac-3b^2)V+2b^3-9abc+27a^2d\); reverse the leading sign first if necessary for the positive tail. The fixed score offset and scale do not affect the statement in the transformed ranges.

These are carrier exclusions and a generic Picard calculation, not assertions that an arbitrary excess supplies one of the excluded carriers. For bounded-degree pure-cube rational one-place charts, the existing [finite geometric shape/class menu](one-place-rational-charts-rigidity-and-score-cubeclasses.md) is broader in its one-place scope. The new degree calculation is for both pure/nonpure, arbitrary genus and arbitrarily many places; it is not a duplicate of that menu.

## 1. Degree divisibility, with arbitrary genus and even singular ambient level

Assume \(f(Z)-T\) is irreducible. Normalize any geometrically integral \(\mathbb Q\)-curve in \(S_T\) not contained at infinity and view \(x,y,z\) as its affine coordinate functions; its algebraic constants are \(\mathbb Q\). Set \(s=x+y\) and \(v=x-y\). Then
\[
 s(s^2+3v^2+4\kappa)=4(T-f(z)).
 \tag{1}
\]
Neither \(s\) nor \(T-f(z)\) is identically zero since otherwise the regular function field would contain a nonrational algebraic root of \(f(Z)-T\). At a closed pole \(P\) of the coordinates, let \(d_P\) be the maximal pole order of \(x,y,z\). If \(s\) has this pole order, \(\operatorname{ord}_P s=-d_P\equiv2d_P\bmod3\). Otherwise \(x,y\) must both have pole order \(d_P\) and cancel exactly in their leading terms, with \(z\) having smaller pole order (use the leading cubic equation). Then \(v\) has pole order \(d_P\), and (1) gives
\[
 \operatorname{ord}_P s-2d_P=\operatorname{ord}_P(T-f(z)).
\]
If \(z\) has a pole the right side is a multiple of three. If \(z\) is regular, the right side is zero unless its residue gives a root of \(f(Z)-T\), in which case \(3\mid[k(P):\mathbb Q]\). Thus in all cases
\[
 [k(P):\mathbb Q]\operatorname{ord}_P s
   \equiv 2[k(P):\mathbb Q]d_P\bmod3 .
\]
At any finite zero of \(s\) the residue also gives a root of the irreducible cubic, so its weighted multiplicity is divisible by three. Taking the degree of the principal divisor of \(s\) shows \(3\mid\sum_{P\text{ at infinity}}[k(P):\mathbb Q]d_P\), which is precisely the projective degree on the normalization. This proof has no smoothness, bounded-degree, or single-place assumption.

For polynomial charts, the lower-degree information survives too. Over \(\mathbb Q\), exponent-three Fermat on the highest coefficients forces exactly two highest-degree coordinates and opposite leading coefficients. Reorder those to be \(x,y\), so for \(D=\max\deg(x,y,z)>0\),
\[
  \deg(s)+2D=3\deg(z),\qquad \deg(s),\deg(z)<D .
\]
If \(s\ne0\) is nonconstant, every irreducible factor of \(s\) has degree divisible by three by specializing at a root in (1). Thus *any* factor of degree not divisible by three, or any maximal degree \(D\not\equiv0\bmod3\), is an exit. Constant \(s\ne0\) would yield a nonconstant polynomial map to \(3s v^2=4(N-f(z))\), \(N=T-(s^3+4\kappa s)/4\). If the cubic on the right is squarefree this is a genus-one curve, which cannot be dominated by \(\mathbb P^1\). If it has a double root \(\mu\), then \(N=f(\mu)\) is a fixed critical value of \(f\); the right side is negative at all sufficiently large positive \(z\), whereas \(s=x+y>0\) there. Hence no positive-tail point of this chart exists. First possible residual: \(D=6\), \(s\) an irreducible cubic and \(\deg z=5\); the field of a root of \(s\) equals a root field of \(f(Z)-T\). In pure cubes with \(T\ne0\), \(s\mid v\) would force \(s^3\mid z^3-T\) and then \(s^2\mid z'\) of degree four, a contradiction; thus \(\gcd(s,v)=1\) in this first residual. This agrees in low pure degree with the classical Mahler/Werebrusov distinctions (see the primary historical formula reference [Choudhry, §1](https://math.colgate.edu/~integers/y26/y26.pdf#page=1)); it does not assert nonexistence of degree six.

## 2. The nine visible and eighteen horizontal lines

Exclude \(T=0\) and singular \(S_T\). These are only finitely many \(T\) for fixed \(\kappa\): smoothness holds at infinity, and a finite singularity has \(f'(x)=f'(y)=f'(z)=0\). Write \(\alpha_1,\alpha_2,\alpha_3\) for the distinct roots of \(f(Z)-T\). Set
\[
 (u,v,w)=(x+y,y+z,z+x),\quad S=x+y+z,\qquad
 u+v+w=2S,\quad uvw=(f(S)-T)/3 .
 \tag{2}
\]
At each \(S=\alpha_i\), the fiber consists of the three lines where a named one of \(u,v,w\) is zero. These give the nine visible lines. No other constant-\(S\) fiber has a line (the product of three linear coordinate functions would be nonzero constant, forcing each constant), and the Fermat elliptic curve at infinity has none.

An arbitrary other affine line can be parameterized by \(S\), so its three coordinates are all degree-one polynomials by the product in (2). It assigns a permutation of the roots to the three coordinates. For each permutation its coefficients have
\[
 u_i(S)=a_i(S-\alpha_i),\qquad \sum_i a_i=2,\quad
 \sum_i a_i\alpha_i=0,\quad \prod_i a_i=1/3 .
\]
The first two linear conditions say \(a_i=2/3+\xi/f'(\alpha_i)\): the first two sums of \(1/f'(\alpha_i)\), \(\alpha_i/f'(\alpha_i)\) vanish by Lagrange interpolation. Since
\[
 \prod_i f'(\alpha_i)=\Delta_0=4\kappa^3+27T^2,\qquad
 \sum_i f'(\alpha_i)=-3\kappa ,
\]
the product condition is
\[
    \xi^3-2\kappa\xi^2=\Delta_0/27. \tag{3}
\]
Its three roots are distinct in this branch: repeated roots would require \(\Delta_0=0\), or \(4\kappa^3+3T^2=0\); the second gives a singular \(S_T\) with \(x=y=z\) critical. Each such \(\xi\) gives six transversal lines, the six permutations. They are distinct (the coordinate root allocation and each affine coefficient recover \(\xi,\pi\)).

The incidence among these lines can be computed without controlling their fields. Within one \(\xi\) block, lines with permutations related by a transposition intersect: the two exchanged affine coordinate functions take the same value at a unique \(S\). Their slopes are distinct since \(\xi\ne0\), and \(f'(\alpha_i)=f'(\alpha_j)\) for \(i\ne j\) would imply \(\alpha_i=-\alpha_j,\alpha_k=0,T=0\). A three-cycle would require \(u_1=u_2=u_3=2S/3\), which implies \(\xi=4\kappa/3\) by comparing the three values of
\[
 \xi(S-\alpha_i)=\tfrac23\,\alpha_i f'(\alpha_i)
                =2T-\tfrac{4\kappa}{3}\alpha_i .
\]
That value was excluded. No additional intersections at infinity occur within the block, because the three distinct direction coefficients sum to 2, so nontrivial permutations do not give proportional directions.

Between distinct blocks \(\xi,\eta\), equal permutations are skew: equality would require \(S=\alpha_i\) for all three different \(\alpha_i\). A transposition swapping \(i,j\) with \(k\) fixed forces \(S=\alpha_k\) from the common coordinate, and the exchanged coordinates then require
\[
 \xi+\eta=-\tfrac23(\alpha_i-\alpha_j)^2 .
\]
The third value \(\theta\) of (3) would be \(2\kappa-\xi-\eta=-2\kappa/3-2\alpha_k^2\). But \(\Delta_0=(3\alpha_k^2+\kappa)^2(3\alpha_k^2+4\kappa)\), and this \(\theta\) satisfies \(27\theta^2(\theta-2\kappa)=-8\Delta_0\ne\Delta_0\). At infinity the common coordinate direction coefficient for such a transposition likewise precludes coincidence, since equality of that coefficient gives \(\xi=\eta\); the directions are normalized to sum to 2. The same-infinite-direction obstruction applies to equal permutations.

Finally each transversal meets exactly one visible line in each of the three root fibers (one coordinate vanishes, the other two do not), and no visible line at infinity since that line has homogeneous total zero. Every line on a smooth cubic surface meets exactly ten others. This follows directly from the [six-point blow-up and its 27 lines](https://services.math.duke.edu/~mckean/rational-lines-cubic.pdf#page=6): exceptional lines, transforms of pair lines and transforms of five-point conics each have intersection number one with ten others. Counting the three visible and three within-block transpositions, the four remaining intersections must be the two three-cycles in each of the two other blocks. This establishes the whole needed incidence table.

Consequently every six pairwise skew lines entirely among the eighteen transversals consist of two whole parity triples in two different \(\xi\) blocks, with opposite parity between the blocks, omitting the third block. Indeed each block can contribute only one parity. Two blocks contributing the same parity can both be used only if they contribute the same single permutation; any group of size at least two forces every other occupied block to use its opposite parity. To reach six, use two groups of three; three-block patterns \((3,2,1)\) and \((2,2,2)\) are incompatible with parity. There are exactly six sextuples.

## 3. From twisted cubics to a fixed Mordell curve

A nonplanar geometrically integral degree-three curve is a twisted cubic. For instance normalization pulls back the embedding line bundle of degree 3 with at least four independent sections, impossible for positive genus by Clifford and Riemann–Roch; in genus zero the complete degree-three linear system is the twisted cubic embedding. Its self-intersection on a smooth cubic surface is 1 by adjunction, and it is nef. It meets each visible line once, since the three lines in each rational family (a named coordinate zero) are Galois conjugate under irreducibility, and their sum is a hyperplane section.

Here is the elementary six-skew-lines test. Over the algebraic closure blow up the plane at six points, and write the nef divisor class of a twisted cubic as \(A L-\sum B_i E_i\). Its square 1 and anticanonical degree 3 give \(\sum B_i^2=A^2-1,\ \sum B_i=3A-3,\ B_i\ge0\). Cauchy gives \(1\le A\le5\). The five multisets of \(B_i\), up to permutation, are respectively \(0^6\), \(1^3 0^3\), \(2\,1^4\,0\), \(2^3 1^3\), \(2^6\). From the three line classes \(E_i,\ L-E_i-E_j,\ 2L-\sum_{j\ne i}E_j\), there are respectively \(6+0+0,\ 3+3+0,\ 1+4+1,\ 0+3+3,\ 0+0+6\) zero intersections. Two of these lines cannot meet: their sum would be a nonzero orthogonal class of square zero, against Hodge index for a class of positive square. For a rational twisted cubic the six lines are Galois-stable and all transversal, because its intersection with each visible line is 1. Section 2 now forces the omitted \(\xi\) of (3) to be rational.

Put \(b=3\xi-2\kappa\), so (3) becomes the monic equation
\[
 b^3-12\kappa^2 b-20\kappa^3=27 T^2.
\]
For \(\kappa=0\), rational \(b\) forces \(T\) a rational cube, contrary to the irreducible-score branch. Otherwise \(b\) is an integer by the rational-root theorem (\(\kappa,T\in\mathbb Z\)), and
\[
 (X,Y)=(3b,27T),\qquad
 Y^2=X^3-108\kappa^2 X-540\kappa^3 .
\]
Its discriminant is nonzero for fixed \(\kappa\ne0\). [Siegel, in Silverman IX.3](https://www.pdmi.ras.ru/~lowdimma/BSD/Silverman-Arithmetic_of_EC.pdf#page=290), gives a finite set of possible integer \(T\) for this fixed curve. No ineffective uniformity in a varying \(\kappa\) is needed.

## 4. Generic rational Picard group and the next exact degree-six form

One can obtain the full generic rational divisor class statement, not just the twisted-cubic exit. Index the nine visible lines by their zero coordinate and by \(\alpha_i\). Their intersection graph is the \(3\times3\) grid: different lines in the same row or column meet and all other pairs are skew. Each row and each column of three adds to the hyperplane class \(H\); the Gram matrix has eigenvalues \(3,-3,-3,-3,-3,0,0,0,0\). Thus their span has rank five, and its invariant subspace is exactly \(\mathbb Q H\): Galois acts transitively on the columns and fixes the rows, and rational invariants pass to this span by averaging over the finite Galois image.

The orthogonal complement has rank two and is negative definite. Each of the six skew transversal sextuples contracts to a plane, giving the pullback \(D\) of a plane line. Every visible line \(L\) meets exactly one of the three contracted lines of a chosen parity block and hence exactly two contracted lines in total. Therefore \(3D\cdot L=H\cdot L+2=3\), and \(D-H\) is a square-\((-2)\) class in the complement. These six classes are distinct, since their contracted line sets can be recovered by the zero intersections of \(D\).

If (3) is irreducible, some Galois element cycles its three roots and hence moves every class to a sextuple with a different omitted root. A real orthogonal map in two dimensions fixing a nonzero vector has order at most two, incompatible with that induced three-cycle. Thus the complement has no invariant and the full invariant space is \(\mathbb Q H\). The geometric integral hyperplane class is primitive, so any actual rational curve divisor class is an integral multiple \(eH\). Descent has no Picard kernel by Hilbert 90, and the surjection of homogeneous degree-\(e\) equations onto \(H^0(S_T,\mathcal O(e))\) gives the curve as a complete intersection with a rational hypersurface of degree \(e\). The hypotheses exclude only the already paid virtual binary score case and the finite levels just described.

For a genuine rational one-place polynomial parametrization in this generic sector, its one boundary point is a rational flex of the Fermat cubic at infinity (by exponent-three Fermat). Normalize the tangent to \(x+y=0\). Restriction of the hypersurface equation to the boundary elliptic curve has divisor \(3eP\) and so is proportional to the \(e\)-th power of this tangent line; subtract a degree-\((e-3)\) multiple of the surface equation if necessary. Hence the exact carrier can be written \((X+Y)^e+W G_{e-1}=0\). At the first honest degree-six frontier, with \(\deg(x+y)=3,\ \deg z=5\), this forces
\[
   (x+y)^2+A(x-y)+B(x+y)+Cz+D=0,\qquad A\ne0 .
\]
This cuts the shape of the remaining sextic chart, not its supply or every chart in this normal form. The [finite-field regression](../experiments/check_support_ternary_line_incidence.js) verifies the incidence table and six sextuples on split good specializations, not the unproved sextic exclusion nor the unrestricted moment.
