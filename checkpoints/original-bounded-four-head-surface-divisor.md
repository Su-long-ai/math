# Effective anchor covers and bounded four-head surface divisors

**Structural reduction for supplied real surfaces, not the scalar cut.**
At critical height \(M=n^{2+o(1)}\), under a fixed excess
\(T=T_8\ge n^{5+\delta}\) with \(\delta>1/9\), the opening of the four-head
true surface argument can discard all but bounded-degree surface
divisors. In the survivors, every geometric generic head-fibre component
is a smooth plane cubic or a degree-six quadric section of its actual
ternary cubic surface. The number of those generic components is at
most three for a plane head and at most two for a sextic head. The
surface itself is of class \(dH_{\rm hyp}\), \(d\le5\), in its smooth
four-root cubic threefold. The last geometric step includes an
infinity-divisor observation from the independent PTE line.
See [the integrated cut](original-quadric-anchor-colours.md) for the signed transfer and the generic quadric justification after the degree bound.
No supplied surface is shown here to exist, and the remaining
low-degree divisors are not all paid.

Use the signed monotone depressed root coordinates and \(g(x)=x^3+\kappa x\)
of [the Picard and four-head note](original-signed-four-pencils.md).
Write \(X_h\subset{\bf P}^4\) for the threefold with affine equation
\(\sum_{i=1}^4g(x_i)=h\). Here \(h\) is an actual integer four-score, while
\(H_{\rm hyp}\) below denotes the hyperplane divisor class.
A fixed finite list of singular \(X_h\)'s costs \(Ln^4\), since the
gradient at infinity never vanishes, and its affine critical values form
a fixed finite set. Constants \(L=M^{o(1)}\) denote adjustable divisor
and subpower losses. Write \(D\ge2\) for the initial supplied polynomial
degree, and choose its fixed growth exponent sufficiently small in the
excess parameter.

## 1. Making the actual geometry arithmetic

The supply hypothesis gives a real polynomial of degree at most \(D\)
in three raw coordinates for each \(h\). Its actual marked words can
first be retained by a nonzero *integer* polynomial of the same degree.
Evaluate all its available monomials on the actual integer marks. The real
linear dependency implies that this integer matrix has nontrivial rational
kernel. A maximal independent minor and one additional column give an
integer kernel vector of logarithmic height \(O(D^{O(1)}\log(3M))\):
there are \(O(D^3)\) columns and each entry has size \(M^{O(D)}\).
No arithmetic assumption on the originally supplied coefficients is made.
That polynomial does not vanish on all \(X_h\), since projecting away one
coordinate of the cubic gives a surjective map by its monic equation.
Thus we can select one geometric surface component \(W\) per \(h\) at
polynomial loss in \(D\), as in the previous crossing argument.
Components not rationally defined have their integer points in the
intersection with a distinct conjugate, a curve of degree \(D^{O(1)}\)
and at most \(D^{O(1)}n\) grid points. We omit them. We also omit
surfaces on which any pair of coordinate functions is algebraically
dependent: the actual coordinate pairs then occupy an algebraic plane
curve of degree at most \(\deg W\), with \(O(D^{O(1)}n)\) actual pairs,
and the remaining two roots have a prescribed true binary sum.
These cases cost \(D^{O(1)}Ln^5\) overall. Hence assume all six pairs are
independent.

For a fixed raw head \(x\), its geometric generic fibres have \(b\)
components of the same degree \(d_c\). For our arithmetic step take
\(d_c\le6\). Choose a generic rational linear projection from the last
three coordinates to two coordinates \(Y,Z\). It is birational on
every generic curve component, preserves its degree, and keeps distinct
components distinct. The kernel direction at infinity avoids the curves
and the exceptional secant directions where the generic fibre of the
projection is multiple; similarly it avoids the pairwise secant directions
where two projected curves coincide. These conditions admit a choice
of integral coefficients of size \(D^{O(1)}\): the pair-of-points
secant incidences are defined in fixed ambient dimension with degrees
\(D^{O(1)}\); their positive-dimensional fibre loci and the forbidden
points at infinity are contained in degree-\(D^{O(1)}\) algebraic
subsets by fixed-dimensional elimination. A grid larger than their
degrees avoids them. This argument works over the geometric generic
head field; the avoidance polynomial need not have rational
coefficients for the grid assertion.

After this coordinate change, eliminate the omitted coordinate from
the cubic and the small integer polynomial of the preceding paragraph.
Their resultant is nonzero (the cubic is irreducible and can be made
monic up to a nonzero constant in the omitted direction), of degree
\(D^{O(1)}\), with coefficients of logarithmic height
\(D^{O(1)}\log(3M)\). Sylvester determinants give both bounds.
The projected image of \(W\) is a geometrically integral hypersurface
of \((x,Y,Z)\); choose its primitive integer equation \(P\), a factor
of that resultant. Factor height remains within the same bounds by
the usual polynomial factor-height inequality. Alternatively,
Kronecker substitution, with digit base exceeding all variable
degrees, embeds the factorization into one variable in degree
\(D^{O(1)}\) without coefficient collisions, where the ordinary
Mignotte bound suffices.

Make one further generic small linear coordinate choice so the degree in
\(Z\) of each absolute generic factor is exactly \(d_c\). Specialize
\(Y=a\) at a small integer for which the resulting polynomial in \(Z\)
is separable over \(\mathbb Q(x)\) and retains this degree for all
factors. The leading coefficient and discriminant guards are nonzero
polynomials of degree \(D^{O(1)}\) before choosing \(a\); their failure
cannot cover a grid of larger size. The geometric factor
specialization guard from the four-pencil proof still discards only
\(D^{O(1)}\) actual values of \(x\).

## 2. An effective integer-anchor bound for the Stein degree

Put \(P(x,a,Z)=\sum_{i=0}^m A_i(x)Z^i\) with
\(m=bd_c\le D^{O(1)}\) and \(\Delta(x)=A_m(x)\ne0\).
The adjusted roots \(\alpha_j=\Delta Z_j\) are roots of the **monic**
polynomial
\[
 U^m+A_{m-1}(x)U^{m-1}+A_{m-2}(x)\Delta(x)U^{m-2}
                 +\cdots+A_0(x)\Delta(x)^{m-1}.
\]
They are integral over \(\mathbb Z[x]\). For any \(d_c\)-subset \(S\)
of these roots use the \(d_c\) power sums
\((\sum_{j\in S}\alpha_j^k)_{1\le k\le d_c}\).
Newton identities recover the block from the tuple. A linear
combination with bounded integer coefficients separates all these
tuples over the generic field (avoid their pairwise hyperplanes).
There are only \(\binom{m}{d_c}=D^{O(1)}\) virtual blocks, since
\(d_c\le6\), so the coefficients can themselves be polynomial in \(D\).
The monic product resolvent over those signatures has coefficients
in \(\mathbb Z[x]\): they are symmetric, hence rational over
\(\mathbb Q(x)\), and integral over the integrally closed
\(\mathbb Z[x]\). Its degrees and log heights are \(D^{O(1)}\) and
\(D^{O(1)}\log(3M)\). For instance, a Cauchy root bound for the displayed
monic polynomial bounds signatures on \(|x|=1\) by \(M^{D^{O(1)}}\),
and growth at \(\infty\) bounds their polynomial degrees; apply the
same polynomial factor-height inequality to a resolvent factor.

The \(b\) blocks of actual generic curve components form one Galois
orbit, so their signatures give one irreducible monic factor \(F(x,U)\)
of degree exactly \(b\) in \(U\). At a nonexceptional actual integer
anchor \(x\), a rationally defined rich component yields a **rational**
signature of its true block (ordinary symmetric power sums of its
roots), hence an **integer** root of \(F(x,U)\). This transfer uses
only the specialization of the retained factor product at a common
place and the good leading/discriminant guards. A geometric component
of bounded degree that is not rationally defined can carry only
\(D^{O(1)}\) true points, by intersection with a distinct conjugate,
and has no effect on the rich stock.

Here the following elementary **uniform** estimate is enough, with
\(\eta>0\) fixed:
\[
 \#\{x\in[-CM,CM]\cap\mathbb Z:F(x,U)=0
                         \text{ for some integer }U\}
                   \ll_{\eta,f} D^{O(1)} M^{1/b+\eta}.
 \tag{1}
\]
For \(b=1\) this is trivial. If \(F\) is irreducible over \(\mathbb Q\)
but not geometrically irreducible, all rational points are in an
intersection of distinct absolute factors, so the geometric degree
already pays. Otherwise remove the bounded algebraic set of singular
integer points. All remaining \(U\)'s have size at most \(M^{C_1}\),
\(C_1=D^{O(1)}\) by the monic root bound, and each nonzero first
derivative at an actual point has logarithmic absolute value
\(D^{O(1)}\log(3M)\). Choose once \(D^{O(1)}\) distinct primes
\(p\asymp M^{1/b+\eta/2}\), enough that at least one avoids that
nonzero derivative for every point. This is possible for small enough
growth exponent of \(D\) using the prime number theorem. At each
such prime there are \(O(\deg F\cdot p)\) smooth affine residue cells,
by the polynomial grid bound. In one cell choose the
\(s=b(J+1)\) monomials \(X^iU^j\), \(0\le i\le J\),
\(0\le j<b\), with \(J\gg_{\eta} C_1 b+1\). Any \(s\)-point evaluation
determinant is divisible by \(p^{s(s-1)/2}\): a unit derivative
provides the integral one-variable formal implicit chart at that
cell, and the columns of distinct Taylor orders start at orders
\(0,\ldots,s-1\). But its archimedean bound is
\[
 s!\, (CM)^{bJ(J+1)/2}\,
                    M^{C_1(J+1)b(b-1)/2}.
\]
The prime power exceeds this bound by the choice of \(J\) (enlarge
the fixed constant and use the slack \(\eta/2\)); hence all such
determinants are zero. A nonzero linear combination of the monomials
vanishes on the cell and is coprime to \(F\), since its \(U\)-degree
is less than \(b\). Bézout gives \(D^{O(1)}\) points in each cell.
Summing primes and cells proves (1). This argument is the elementary
unequal-box determinant mechanism for the special monic problem;
compare [Castillo--Dietmann's Lemmas 6--7](https://arxiv.org/pdf/1602.00314),
which give the \(1/b\) exponent at fixed degree. The polynomial degree
loss used here follows directly from the bounded parameters above.

By the affine curve estimate each genuine degree-\(d_c\) fibre
contributes at most \(D^{O(1)}M^{1/d_c+o(1)}\) words. Thus when
\(1/b+1/d_c\le1/2\), the entire head on one \(h\) contributes at most
\(D^{O(1)}M^{1/2+\eta+o(1)}\) marks, including the polynomially many
components and the paid exceptional anchors. Weighting by \(r_h\)
and using \(\sum_h r_h=n^4\) gives \(o(T)\) at critical height for any
fixed excess, with small enough losses. This pays \(b\ge3\) for
sextic heads, and \(b\ge6\) for plane heads. For heads of degree at
least nine, the previously audited *second crossing* already pays
\(\delta>1/9\), using \(r\le D^{O(1)}M^{1/9+o(1)}\). Singular degree-three
sections and exceptional \(K\)'s were paid in the earlier note.

## 3. Plane heads of Stein degree four or five are impossible

Assume all generic head degrees are at most six and every plane head
under discussion has smooth geometric fibres. Suppose \(x\) is one
plane head with \(b_x\ge4\). For any other coordinate \(j\), all-pair
independence implies that its geometric generic connected fibre
\(C_j\) maps nonconstantly to the projective Stein base \(B_x\).
The composite \(C_j\to B_x\to{\bf P}^1_x\) has degree at most
\(\deg C_j\le6\), by a hyperplane section of the actual embedded
curve. Consequently \(C_j\to B_x\) has degree one. Taking one
\(j=y\) first, the dominant map \(W\dashrightarrow B_x\times B_y\)
has degree one. Its generic \(x\)-fibre is a smooth plane cubic,
so \(B_y\) is elliptic. Work over \(\mathbb C\) and identify
\(W\) birationally with \(B_x\times E\), \(E=B_y\).

The generic connected fibre of every head other than \(x\) is in
this product the graph of a morphism \(B_x\to E\), by the degree-one
fact and properness of the smooth curves. In an algebraic family,
such morphisms differ only by translations of a fixed morphism
\(\psi_j\): the induced homomorphisms \(\operatorname{Jac}(B_x)\to E\)
are discrete, or equivalently apply the rigidity lemma after
fixing the value at one base point. Thus the corresponding raw
coordinate factors through \(e-\psi_j(c)\) on \((c,e)\in B_x\times E\);
it is constant on its generic connected graph fibres and descends
to the elliptic base. Its poles are supported on finitely many
graph translates. But \(x\) has a pole along an entire vertical
elliptic fibre over a pole of \(x:B_x\to{\bf P}^1\). None of the
other three raw coordinates can have a pole along this divisor.
This contradicts \(\sum_i g(x_i)=h\), since the order-three term of
\(g(x)\) dominates its lower terms there. This pays the remaining
large-\(b\) plane heads geometrically, without a bound on the
arithmetic of their bases.

## 4. Degree of the surviving surface

On smooth \(X_h\) we have \(\operatorname{Pic}(X_h)=\mathbb ZH_{\rm hyp}\)
by Lefschetz. The surface divisor \(W\) of class \(dH_{\rm hyp}\)
is cut by a homogeneous form of degree \(d\), using the hypersurface
restriction sequence. For the \(i\)-th coordinate-pencil hyperplane
\(x_i=c t\), its fixed curve is the Fermat plane cubic
\(B_i=\{x_i=t=0\}\cap X_h\). If the form vanishes there to generic
order \(v_i\) in the normal parameters \((x_i,t)\), then
\(v_i\) is its exact multiplicity on a generic member of the pencil:
its first nonzero initial homogeneous term stays nonzero upon
substitution \(x_i=c t\) with \(c\) transcendental. Removing this
fixed curve leaves its geometrically reduced movable part, so
\[
 3(d-v_i)=b_i d_i.
\]
On the infinity cubic surface \(X_h\cap\{t=0\}\), the same form
has nonzero restriction (otherwise \(W\) would be the infinity
surface) and vanishes along each distinct \(B_i\) to at least \(v_i\).
Comparing degrees gives \(d\ge\sum_i v_i\), and consequently
\(9d\le\sum_i b_i d_i\). By the preceding arithmetic and geometric
reductions each term is at most 12. Hence \(d\le5\).
If all geometric fibres are plane cubics their existing four-pencil
classification and the corrected raw affine receiver apply, so one
can further restrict attention to surfaces with a sextic head.

This is a reduction of the \(\delta>1/9\), critical-height supplied
surface problem to a short list of actual degree strata. It is not
an avoidance estimate at \(1/9\): the bounded-degree surfaces with
one or more genuine sextic heads are still not fully paid.
