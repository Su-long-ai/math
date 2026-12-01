# A mirror Newton-polytope cut for individual intrinsic surfaces

This is an additional deterministic exit for the remaining low-degree
bad-reduction surfaces in the balanced macro setting of
`secondary-determinant-and-true-curve-exit.md`. It does not prove that
all surfaces pass, and does not itself produce an inverse for n^5 energy.
Here n^2 asymptotic to M, each coefficient length <=L~n^(2/3), each macro
step |d_i|~n^(16/3), and gcd(d_1,d_2,d_3)=1. For any relevant box
|B|=O(n^6), since otherwise P(x)=B+d.k is not possible for
1<=x<=M and 0<=k_i<L.

On the smooth affine threefold G: P(x)-B-d.k=0 consider an absolutely
irreducible intrinsic hypersurface defined there by a single irreducible
generator. Existence of a generator for codimension one follows here
without a general factoriality assertion: eliminate any coefficient
of nonzero stride over Q to identify G with affine 3-space. Represent
the generator by a polynomial, divide by P(x)-B-d.k in x over Q[k],
and clear constant denominators and content. Its canonical representative
on G is a primitive integer polynomial of x-degree at most 2, unique
up to a sign. Write it
     H(x,k)=sum_(0<=i<=2,j>=0) x^i H_ij(k),
where H_ij is homogeneous of total coefficient-degree j; zero terms
are ignored. Put
    D0=max(i+3j),           W=max L^(3i+j) ||H_ij||.
All implicit constants below may depend on a fixed degree bound and P.
Underlying equations have polynomial height for the determinant
application. If a supplied H is reducible **on G**, factor its
generator in the eliminated-coordinate polynomial ring and normalize
each component separately before applying this theorem.

**Criterion.** If W >= L^D0 n^(-epsilon) for a sufficiently small
absolute fixed epsilon>0, then the entire coefficient-box projection
of the intrinsic surface is covered by O(n^(O(epsilon)+eta)) curves of
bounded degree, and the true-root curve exit pays it on each short bin.
No good-reduction proportion at any d_i is required. In particular the
coefficient-free sufficient comparison max(3i+j)>=max(i+3j) is enough.
For true subpower losses one may simply write W>=L^D0 n^(-o(1)).
The polynomial-dependent prefactor in the allowed fixed epsilon is
bounded for all positive fixed degrees (in the cover exponent the
loss is at most 3epsilon times a bounded factor).

## 1. Degree, primitivity and the finite projection

Let R(k)=Res_x(P(x)-B-d.k,H(x,k)). Its coefficient projection is
finite, since P has constant nonzero leading coefficient. The
irreducible intrinsic surface therefore has as image an irreducible
surface F(k)=0, where F is taken primitive, and the resultant is
C F^f up to sign. Indeed specializing k gives R(k)=0 exactly when
the two equations have a common root; the fixed leading coefficient
of P excludes extraneous components at infinity in x. The exponent
f is the generic degree of the map on that divisor (1<=f<=3):
the monic cubic algebra over Q[k] is finite free and defined by a
prime; the divisor of the norm of a generator is the pushforward of
its simple zero divisor. The argument only needs 1<=f<=O_deg(1),
which already follows from bounded degree and the same zero locus.
Degree drops of H in x contribute only a nonzero constant power of lc P.

The scalar C is bounded in terms of the degree and P, uniformly in
the coefficients. At p not dividing lc P the graph polynomial is still
absolutely irreducible, being linear in one coordinate of k with unit
coefficient; it has exact x-degree 3. The primitive H is nonzero mod p
and has x-degree <=2, so the resultant has p-content zero. For each
of the finitely many p dividing lc P, let B,d and H range over the
compact Z_p parameter spaces with d primitive at p and H having at
least one coefficient a p-unit. The fixed-size resultant vector cannot
vanish identically over Q_p by the same graph/degree contradiction,
even if H drops its x-degree (extra scalar factors of lc P are fixed).
Thus its p-content is bounded above by a fixed integer. Gauss's lemma
for primitive F proves the assertion about C.

The total degree of R is D0. To see the top part, let m be the largest
j with nonzero H_ij and b the largest i with H_im nonzero; then
D0=3m+b. On replacing k by T v, the three roots in x have leading
asymptotics T^(1/3) times the three cube roots of (d.v)/(lc P) for
generic v. The unique weighted-leading term of H in each factor is
x^b T^m H_bm(v): uniqueness uses 0<=i<=2. Their product gives
the nonzero top form, up to a nonzero bounded factor depending only
on lc P and x-degree,
               (d.k)^b H_bm(k)^3.
Hence deg F=D0/f. This calculation also supplies the simpler top-only
sufficient test ||H_bm||>= n^((4/3)(m-b)-o(1)) used before the
full norm estimate.

## 2. The full real determinant norm cannot cancel

Put k=L v, x=L^3 y (so L^3~n^2), and divide the score equation by
L^9. The resulting polynomial in y has fixed nonzero leading
coefficient, bounded remaining coefficients on the finite parameter
scale, and its linear coefficient-vector in v, d/L^8, has norm
bounded above and away from zero. This is uniform along any sequence
of admissible macro inputs. The normalized equation remains an
irreducible cubic graph in every limit, since at least one v-variable
has nonzero linear coefficient. Normalize H(L^3 y,L v) by W. It
has bounded coefficients and coefficient norm bounded away from zero;
in all limits its y-degree stays <=2. Its norm along the cubic
algebra is therefore a nonzero polynomial in v for every limit:
otherwise the cubic and the reduced-degree polynomial share a factor.
By compactness and continuity of the product over roots of the fixed
monic-normalized cubic (equivalently a finite multiplication determinant)
we obtain
      ||R(L v)|| >> W^3.
The changes in resultant prefactor from lc P are fixed and harmless.
Since R=C F^f and C=O(1), equivalence of bounded-degree coefficient
norms on products (again by compactness, or Gauss norm inequalities)
gives ||F(L v)|| >> W^(3/f).

## 3. Projective height using all homogeneous parts, not only the top

Choose an integer shift w of bounded size so that F(w)!=0; for fixed
degree D=deg F use the grid {0,...,D}^3. Choose a prime h~L not dividing
F(w); there are arbitrarily many such primes since F(w) is nonzero
of polynomial height. The bounded shift and replacing L by h changes
the scaled norm by at most a bounded factor, via affine substitution
and its inverse on bounded-degree coefficient spaces. Write
F(k+w)=sum_j f_j(k), f_j homogeneous of degree j, and form the
homogeneous polynomial in four variables
       Ftilde(k,z)=sum_j h^j f_j(k) z^(D-j).
It is irreducible by homogeneity and a constant rational rescaling.
It is primitive: at p=h its degree-zero-in-k coefficient F(w) is a
unit, and every p!=h sees an integral unit rescaling of primitive
F. Its full coefficient norm is comparable to ||F(L v)||.

Each integral k in the original box gives a projective rational point
[k-w:h] of height O(L) on this surface. Proposition 1 of
[Ellenberg--Venkatesh](https://math.stanford.edu/~akshay/research/tdd.pdf)
in projective surface dimension 2 covers its rational points by
   O_(D,eta)((L^(3/sqrt(D)) ||Ftilde||^(-D^(-3/2))+1)L^eta)
proper subvarieties, of bounded degree. When W>=L^D0 n^(-epsilon),
the bound ||Ftilde||>>W^(3/f) is at least a constant times
L^(3D)n^(-3epsilon/f). This proves the asserted cover count.
Pull affine chart z=h back to the actual coefficient coordinates,
then pull each curve back by the cubic finite projection to (x,k);
the degree stays bounded. If necessary obtain polynomial-height
equations on the rational sample of each proper curve by minors,
as explained in the uniform curve exit. The curve estimate is uniform
for fixed degree, and absorbs the small cover loss. Repeat per
populous root bin only where this intrinsic surface is available.

## 4. Examples and boundary

* An intrinsic affine hyperplane a.k=h x+b with h!=0 and any
  nonzero a gives a term of mirror weight 3 and D0=3. It passes,
  independently of either slope or height of a. If h=0 the
  actual planar-lattice proof in the previous note applies instead.
* Every irreducible native relation of ordinary total degree <=2
  with a nonzero x^2 term and some genuine coefficient-quadratic
  term has D0=6 and mirror weight at least 6. Likewise a true
  surviving bilinear leading term x A_1(k) with no coefficient-only
  term of degree >=2 has D0=4 and mirror weight at least 4.
* A generic coefficient-only quadratic with small integer coefficients
  has D0=6 but mirror weight only 2; neither coefficient norm
  test nor this example rules it out. Separate good-reduction cuts
  in the individual projections can still apply. This work does not
  establish that a generic inverse necessarily selects a surface of
  any specified Newton support.
