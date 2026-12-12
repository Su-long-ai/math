# Mixed cubic polarization on a smooth native score threefold

**Finite-field receiver, not a supply of the requisite genuine
octet marginal.** Let \(q>3\) be prime, \(\kappa,z\in\mathbf F_q\),
and assume that the projective cubic threefold
\[
 {\cal X}_z:\quad
 \sum_{j=1}^4 X_j^3+\kappa X_0^2\sum_{j=1}^4 X_j-zX_0^3=0
                        \quad\text{in }\mathbf P^4
\]
is smooth (geometrically). Write \(X_z={\cal X}_z[1/X_0]\).
Let \(\alpha,\beta:X_z(\mathbf F_q)\to\mathbb C\) have
\(\sum|\alpha|=\sum|\beta|=1\).
For each of their two-coordinate marginals assume
\[
   \sum_{P:\,(P_i,P_j)=(u,v)}|\alpha(P)|,\quad
   \sum_{Q:\,(Q_i,Q_j)=(u,v)}|\beta(Q)|
                 \ \le\ q^{-2+\eta}\qquad(i\ne j).                \tag{1}
\]
These may be marginals of genuine physical owners with multiple
lifts, provided (1) is actually proved for their normalized
absolute weights. Let \(b\in\mathbf F_q^\times\) be fixed, and
allow an **arbitrary source-dependent linear coefficient vector**
\(A(P)\in\mathbf F_q^4\) (in particular \(A_j(P)=a(P)P_j^2\)).
Then for every nontrivial additive character \(e_q\),
\[
 \left|\sum_{P,Q}\alpha(P)\beta(Q)
 e_q\!\left(A(P)\cdot Q+b\sum_jP_jQ_j^2\right)\right|
                 \ll q^{-1/4+\eta}.                             \tag{2}
\]
For \(\eta=1/16\) this is \(O(q^{-3/16})\).
Unnormalized weights acquire their two \(L^1\) masses.
An extra factorable real phase on the original source and
target is harmless. The result does not assert an estimate
for a coefficient \(b(P)\) varying arbitrarily with the source,
or any attachment to a real signed stock without (1).

## 1. Complete Gram bounds and their exact exceptional cones

Cauchy in the target and (1) reduce the square in (2) to
\(q^{-2+\eta}\) times the mean absolute complete Gram sum over
the probability law \(|\alpha(P)\alpha(P')|\):
\[
 S(\xi,\nu)=\sum_{x\in X_z(\mathbf F_q)}
       e_q\!\left(\sum_j \xi_jx_j^2+\nu_jx_j\right),
 \quad
 \xi=b(P-P'),\quad \nu=A(P)-A(P').          \tag{3}
\]
The estimate below is uniform in the linear term \(\nu\).
Call \(\xi\) good if all four entries are nonzero and
\(\sum_{j\in I}\xi_j^3\ne0\) for every subset \(I\) with
at least two indices. At infinity the Fermat cubic surface
\(\sum X_j^3=0\) is smooth. Its intersection with
\(\sum \xi_jX_j^2=0\) is a smooth curve: if gradients were
dependent at an intersection point, the nonzero coordinates
of that point would all be a common nonzero multiple of the
corresponding \(\xi_j\); the Fermat equation then gives the
forbidden subset cube sum. The nondegenerate diagonal quadric
has no vanishing full gradient at a projective point.
The two forms are not proportional or divisibility-related,
so the intersection has the expected codimension.
Thus the [Katz smooth-infinity square-root bound](https://web.math.princeton.edu/~nmk/ESES.pdf)
(*Estimates for “Singular” Exponential Sums*, pp. 875–876,
recalling *Sommes Exponentielles* §5.1.1) gives
\[
                       |S(\xi,\nu)|\ll q^{3/2}                 \tag{4}
\]
for good \(\xi\). Indeed \({\cal X}_z\) is geometrically
connected (a reducible projective hypersurface would meet
itself and be singular), the infinity section is smooth,
the test quadric is transverse there, and its pole degree
two is prime to the characteristic. No hypothesis on
singularities of finite critical points of the quadratic
test is needed. All constants are bounded in the fixed
complete-intersection type.

For any \(\xi\) with at most two zero entries, we also have
\(|S|\ll q^2\) regardless of transversality. Use a multiplier
for the cubic score equation. Each nonzero multiplier gives
a product of four one-variable cubic sums bounded by
\(O(q^2)\) by Weil, before division by \(q\) and summation
over multipliers. The zero multiplier gives at most
\(q^{1+k/2}\) when \(k\) entries of \(\xi\) vanish, by the
quadratic Gauss estimate (a nonzero linear coefficient in a
zero quadratic slot can only reduce it). Thus \(k\le2\)
is sufficient. For \(k\ge3\) use
\(|X_z(\mathbf F_q)|\ll q^3\). The event that at least two
coordinates of \(P,P'\) agree already has probability
\(O(q^{-2+\eta})\) by (1); it pays the \(k\ge3\) case.

## 2. The bad cone events under the same pair witnesses

Write \(\mu=|\alpha|\). A single matching coordinate has
probability at most \(q^{-1+\eta}\) by summing (1) over a second
coordinate. For a fixed two-element subset \(I\), the event
\(\sum_{I}(P_j-P_j')^3=0\) has probability
\(O(q^{-1+\eta})\): fix \(P'\); the two specified coordinates
of \(P\) lie on \(O(q)\) points, each of projected mass
at most \(q^{-2+\eta}\).

For \(I\) of size three, use the cone \(C_3:\sum_{i\in I}x_i^3=0\).
Its zero frequency has size \(O(q^2)\); at nonzero frequency
\(\xi\), the unnormalized Fourier coefficient is
\[
 1+q\,\#\{[x]\in\mathbf P^2(\mathbf F_q):x\in C_3,\ \xi\cdot x=0\}
      -\#\{[x]\in\mathbf P^2(\mathbf F_q):x\in C_3\}.
\]
This follows by summing all nonzero representatives of each
projective point. The smooth plane Fermat cubic has no line
component, so the line-section count is at most three and
the coefficient is \(O(q)\). The projected three-coordinate
probability has squared \(L^2\) norm \(\le q^{-2+\eta}\)
by (1). Fourier inversion and Parseval therefore bound the
bad probability by \(O(q^{-1+\eta})\).

For all four indices consider the cone over the smooth
Fermat cubic surface \({\cal F}\subset\mathbf P^3\).
The same projective formula holds. One has
\(\#{\cal F}(\mathbf F_q)=q^2+O(q)\): count its affine cone
by the multiplier for the homogeneous cubic equation, using
one-variable cubic Weil for the nonzero multipliers.
A geometrically integral plane section, including a
singular integral one, has \(q+O(\sqrt q)\) rational points:
normalize and use the Weil bound for a curve of genus at
most one; the bounded-degree singularity correction is
\(O(1)\). Thus its Fourier coefficient is \(O(q^{3/2})\).
A geometrically reducible section has \(O(q)\) points and
coefficient \(O(q^2)\), and contains a geometric line of
\({\cal F}\).

The only geometric lines of \({\cal F}\) are the 27 usual
ones. To check this without a line-count assumption,
parametrize a line by four linear forms in two variables.
The cubes of at most four pairwise nonproportional binary
linear forms are linearly independent, by the Vandermonde
matrix in the basis of binary cubics (choose an affine
chart for these directions; the binomial coefficients are
units in characteristic \(>3\)). Hence each proportionality
class of nonzero coordinate forms must have at least two
members in the zero sum of their cubes. There must be at
least two classes to parametrize a line. Thus there are
exactly two classes of size two, their ratios each cubing
to \(-1\). This gives three partitions into two pairs and
three choices of ratio in each pair.

For any such geometric two-dimensional vector plane \(L\),
let \(V=L^\perp\cap\mathbf F_q^4\); it has dimension at most
two. Its Fourier contribution with the \(O(q^2)\) coefficient
bound is at most a constant times
\[
      q^{\dim V-2}\Pr_{P,P'\sim\mu}[P-P'\in V^\perp],
\]
by orthogonality on the subspace. If \(\dim V\le1\) this is
already \(O(q^{-1})\). If \(\dim V=2\), any affine coset
of \(V^\perp\) meets \(X_z\) in at most \(3q\) points.
Indeed a smooth projective cubic threefold contains no
projective plane: if one were cut out by independent
linear forms \(u=v=0\), its cubic equation would be
\(uA_2+vB_2=0\). The two quadrics restricted to the putative
plane have a common geometric zero; at that point all
tangential and transverse derivatives vanish, contradicting
smoothness. Thus the restriction to the corresponding
affine two-plane is a nonzero polynomial of degree at most
three, giving the stated count. Its \(\mu\)-mass is
\(O(q^{-1+\eta})\) by (1). This pays each exceptional
frequency plane. All other frequencies cost
\(O(q^{3/2})\|\mu\|_2^2\ll q^{-1/2+\eta}\). Including the
zero frequency gives
\[
              \Pr[\text{the Gram leading vector is bad}]
                            \ll q^{-1/2+\eta}.                   \tag{5}
\]
The fixed nonzero scalar \(b\) does not affect any cone event.
Combining (4), (5), the \(O(q^2)\) general bound with at most
two zero entries, and the exceptional \(O(q^3)\) allowance
proves a mean Gram bound \(O(q^{3/2+\eta})\).
Multiplication by \(q^{-2+\eta}\) and square root give (2).

**Boundary.** No ordinary additive energy hypothesis is used
in this proof. Allowing the whole linear coefficient vector \(A(P)\) to depend
arbitrarily on the true source changes only the lower Gram coefficients.
Allowing \(b(P)\) to depend arbitrarily on the source changes
the leading vector to \(b(P)P-b(P')P'\); the two-coordinate
bound and the cone incidence proof cannot simply be applied
to that rescaled law. For example a source-dependent \(b\)
can make one nonzero projected linear form identically one.

## Joint-frequency mean for any fixed finite set of source orientations

Fix a finite list of permutations of the four slots. Let \(k\ge1\)
be bounded. For each actual source \(P\), choose an arbitrary
\(k\)-tuple \((\sigma_{1,P},\ldots,\sigma_{k,P})\) from this list.
One may choose any affine-linear lower term
\(A_{\mathbf b}(P)\cdot Q+\ell_{\mathbf b}(P)\) depending on the
full source and the frequency \(\mathbf b=(b_1,\ldots,b_k)\).
Under the same fixed absolute marginals (1), put
\[
 B_{\mathbf b}=\sum_{P,Q}\alpha_{\mathbf b}(P)\beta_{\mathbf b}(Q)
 e_q\!\left(\sum_{\ell=1}^k b_\ell\,
       (\sigma_{\ell,P}P)\cdot Q^{\odot2}
      +A_{\mathbf b}(P)\cdot Q+\ell_{\mathbf b}(P)\right),
\]
where the complex factorable weights may also vary with the
frequency provided \(|\alpha_{\mathbf b}|\le|\alpha|\),
\(|\beta_{\mathbf b}|\le|\beta|\) for fixed measures satisfying
(1). Then
\[
                   \mathbb E_{\mathbf b\in\mathbf F_q^k}
                         |B_{\mathbf b}|^2
                  \ll_k q^{-1/2+2\eta}.                       \tag{6}
\]
Thus the absolute first moment is \(O_k(q^{-1/4+\eta})\).
There is no assertion that every fixed multidimensional
frequency obeys the bound.

Partition sources by their chosen permutation tuple. There
are only a bounded number of parts. Apply Cauchy over the
parts to the square, and in a fixed part reindex all source
owners by \(\sigma_1\), preserving the smooth score variety
and the absolute pair marginals. No probability renormalization
of a small part is needed; the original measure dominates
its weights. Thus write
\(L_{\mathbf b}=\sum_\ell b_\ell\sigma_\ell\) with
\(\sigma_1=I\). In the complete target Gram its leading vector
is \(L_{\mathbf b}(P-P')\), with an arbitrary lower term.
For a pair whose original difference is good, all the
coordinate nonvanishing tests and all the subset-cube tests
on \(L_{\mathbf b}(P-P')\) are nonzero polynomials in
\(\mathbf b\), because at \(\mathbf e_1\) they have the given
good values. Each has \(O_k(1/q)\) zero fraction by
Schwartz–Zippel. Those pairs whose original difference was
bad already have the small mass (5). Thus the averaged
bad mass is \(O_k(q^{-1/2+\eta})\).

The \(q^3\) bound for a leading vector with at least three
zero entries needs a stronger check. Discard the frequency
vectors for which \(\det L_{\mathbf b}=0\) or for which
\(\sum_i ((\operatorname{adj} L_{\mathbf b})e_j)_i^3=0\)
for any of the four coordinate vectors \(e_j\).
All five polynomials are nonzero at \(\mathbf e_1\), so
this costs \(O_k(1/q)\) in (6) using \(|B_{\mathbf b}|\le1\).
For every remaining frequency and fixed \(P\), a vector
\(P'\) with at least three zero entries in
\(L_{\mathbf b}(P-P')\) belongs to one of four affine lines
through \(P\), with direction \(L_{\mathbf b}^{-1}e_j\).
Its restriction of the original cubic score has a nonzero
leading cubic coefficient, exactly the inverse-axis cube
condition just enforced. There are at most three points
on the given true score level along each such line.
Their total dominated source mass is \(O(q^{-2+\eta})\)
by (1), uniformly in \(P\). This pays all the large Gram
exceptions. The same completed-target Cauchy as in (3),
followed by averaging in \(\mathbf b\), gives (6).

For example, one may test \(k\) true quadratic roofs with
arbitrary affine lower terms chosen from the whole source,
with their normalized quadratic tops the chosen
permutations of the source. The joint zero condition is
expanded using all \(\mathbf b\) with flat Fourier
coefficients \(q^{-k}\), and (6) bounds its signed
correlation by \(O_k(q^{-1/4+\eta})\), including the harmless
zero-frequency \(q^{-k}\) term. Summing a list of \(J\)
such tests costs at most \(J\) times the bound. This is an
auxiliary-prime dispersion result on the same exact
integer score and factorable real phase when (1) has been
supplied there. It is not a positive supply of the roofs.

## Stronger uniform complete Gram by Fourier stationary phase

We can remove all smooth-leading-quadric requirements in the
\(\lambda\ne0\) part of the completed Gram. For the same smooth
score level, every \(\xi,\nu\in\mathbf F_q^4\) satisfies
\[
 S(\xi,\nu)=\frac1q\prod_{j=1}^4
                    \sum_{x\in\mathbf F_q}e_q(\xi_jx^2+\nu_jx)
              +O(q^{3/2}),                                      \tag{7}
\]
uniformly. In particular \(|S|\ll q^{3/2}\) whenever at most
one \(\xi_j\) vanishes, no matter which subset cube sums vanish.
The only larger possible term is the displayed actual
zero-multiplier Gaussian product.

Here is a local-monodromy proof, kept separate from the
elementary cone accounting above. Write \(F(x)=x^3+\kappa x\)
and \(g_j(x)=\xi_jx^2+\nu_jx\). For each \(j\) view
\[
             \sum_x e_q(\lambda F(x)+g_j(x))
\]
as the Fourier transform in \(\lambda\) of the actual finite
pushforward \(F_*\mathcal L_{\psi(g_j)}\) from the \(x\)-line
to the \(y\)-line. The finite separable map \(F\) has degree
three and is totally tamely ramified at infinity. Its finite
branch points are the critical values \(F(c)\) with \(F'(c)=0\):
two simple ramification points when \(\kappa\ne0\), or one
tame ramification point of degree three when \(\kappa=0\).
Since the input Artin–Schreier sheaf is lisse at every
finite point, the pushforward is tame at each finite branch
value and is the middle extension (its branch stalks are
the inertia invariants of the corresponding local sheets).
At infinity the input breaks are \(\le2\); passage down the
tame degree-three extension makes the pushforward breaks
\(\le2/3\).

Apply [Laumon, *Transformation de Fourier, constantes
d'équations fonctionnelles et conjecture de Weil*](https://www.numdam.org/item/PMIHES_1987__65__131_0.pdf),
Corollary 2.3.1.3 (p. 159), Propositions 2.3.2.1 and 2.3.3.1
(pp. 160–161), and Theorem 2.4.3 (pp. 163–164 in the printed paper).
The corresponding statements are also collected in
[Katz, *Travaux de Laumon*](https://www.numdam.org/item/SB_1987-1988__30__105_0.pdf),
Theorem 2(3), stationary phase Theorem 3, Lemma 5,
Corollary 7, Theorems 10 and 13 (pp. 112–118).
The Fourier local system \({\cal K}_j\) is lisse on the
\(\lambda\)-line away from zero and infinity; breaks \(<1\)
at the input infinity imply this and leave **no**
\((\infty,\infty)\) local term. At output infinity its
remaining local terms come from the finite tame drops at
\(y=c_0=F(c)\). Each such term is tame tensored with the
linear Artin–Schreier character \(\mathcal L_{\psi(c_0\lambda)}\);
this is the tame \((0,\infty)\) formula followed by translation
from \(0\) to \(c_0\). One may use an extension by zero variant
of stationary phase: correcting it to the middle extension
adds or removes only the same translated tame contributions,
so the stated list of possible wild characters is unchanged.
At output zero the input slopes \(s<1\) contribute through
\((\infty,0)\) with slopes \(s/(1-s)\le2\); the finite
specialization terms there do not add wild ramification.

For every \(\lambda\ne0\), the original compactly supported
cohomology in \(x\) is concentrated in degree one, is of rank
two, and is pure of weight one (the Artin–Schreier sheaf of
a degree-three polynomial prime to the characteristic).
Thus \({\cal K}_j\) has these ranks and weights on
\(\mathbf G_m\), with output breaks at zero \(\le2\) and at
infinity \(\le1\). Each trace is minus the corresponding
one-variable exponential sum; four such signs cancel.
Tensor the four \({\cal K}_j\) and twist by
\(\mathcal L_{\psi(-z\lambda)}\). This lisse sheaf has
rank \(16\), weight four, and possible wild characters at
infinity only of the form
\[
                  \mathcal L_{\psi((c_1+c_2+c_3+c_4-z)\lambda)},
               \qquad c_j=F(x_j),\quad F'(x_j)=0 .
\]
Smoothness of \({\cal X}_z\) implies
\(z\ne c_1+c_2+c_3+c_4\) over the algebraic closure:
otherwise the corresponding affine point is singular.
Consequently the twisted sheaf has no inertia invariants
at infinity even after dualizing, and \(H_c^2=0\).
The breaks are at most two at zero and at most one at
infinity, so the total Swan conductor is bounded
(for instance by 48). Grothendieck–Ogg–Shafarevich on
\(\mathbf G_m\) bounds \(\dim H_c^1\) by this conductor,
since also \(H_c^0=0\).
Deligne's weight bound on \(H_c^1\) is five.
The trace formula therefore bounds the sum of the product
over \(\lambda\ne0\) by \(O(q^{5/2})\).
Division by \(q\), and retaining the exact \(\lambda=0\)
part separately, proves (7).

### Arbitrary nonzero source normalization

The original mixed bound (2) still holds if the coefficient
\(b\) is replaced by **arbitrary nonzero** \(b(P)\), even with
an arbitrary full-source linear vector \(A(P)\).
In (3) use now \(\xi=b(P)P-b(P')P'\), and apply (7).
With \(k\) zero coordinates in the leading vector, the
zero-multiplier contribution is at most \(q^{1+k/2}\);
it is zero if any corresponding linear coefficient is
nonzero. For \(k\ge2\), conditional on \(P'\) the original
two coordinates of \(P\) lie on a line through the origin
because \(b(P)\ne0\), hence the probability is
\(O(q^{-1+\eta})\) by (1). This pays \(k=2,3\).
If all four vanish then \(P\) is proportional to \(P'\).
A ray meets the fixed \(X_z\) in at most three points:
the degree-three-plus-linear polynomial in the
dilation parameter is not identically the nonzero
level \(z\). Smoothness implies \(z\ne0\), since over the
algebraic closure a pairing of opposite critical points
provides a critical sum zero. Thus this case has probability
\(O(q^{-2+\eta})\). Averaging (7) again gives
\(O(q^{3/2+\eta})\) for the complete Gram.
This strengthens the fixed-\(b\) statement without needing
any inverse theorem for the rescaled source law.

### Two orientations with arbitrary two nonzero source normalizations

Let \(\pi\) be any fixed involutive permutation of the slots.
For an averaged joint probe with two global frequencies
\(u,v\), allow the quadratic top
\[
                  Z_{u,v}(P)=u b_1(P)P+v b_2(P)\pi P
\]
with both \(b_j(P)\ne0\), and keep any source-dependent lower
linear term and factorable complex weights dominated by (1).
Then the same averaged-square estimate as (6) holds.
A finite list of source choices of the two permutations
whose relative permutation is an involution is allowed by
partitioning and reindexing as there. This statement does
not claim every fixed \((u,v)\) is good.

For each source discard from its own row the projective
ratios \((u:v)\) at which either
\(u b_1(P)+v b_2(P)=0\) or \(u b_1(P)-v b_2(P)=0\).
There are at most two such ratios per source; the averaged
discarded source mass, and therefore its contribution to
the averaged square, is \(O(1/q)\).
For two or more zero coordinates in the remaining leading
difference \(Z_{u,v}(P)-Z_{u,v}(P')\), examine any two
of those coordinates. If at least one of their two linear
equations in \(u,v\) is nonzero, the pair is seen at at
most one projective ratio, hence has averaged rate
\(O(1/q)\). If both equations vanish identically, in
particular two coordinates of \(b_1(P)P-b_1(P')P'\)
vanish, which has probability \(O(q^{-1+\eta})\)
as above. This pays the \(k=2,3\) Gaussian terms in (7).

If the full leading vector agrees at a retained ratio,
both \(+1\) and \(-1\) eigenspace coefficients are nonzero
at the two sources. Thus the \(+1\) and \(-1\) components
of \(P'\) are respectively proportional to those of \(P\).
In particular \(P'\) lies in the vector space spanned
by these two components. Since a smooth cubic threefold
contains no affine plane, there are at most \(O(q)\)
choices of \(P'\) in this space on the true field level,
of mass \(O(q^{-1+\eta})\). A pair with at least one
nonidentically-zero frequency equation is visible at
only one ratio, giving \(O(q^{-2+\eta})\) on average.
If all equations vanish identically, use \(b_1(P)P=
b_1(P')P'\), whose same-ray bound is already
\(O(q^{-2+\eta})\). This pays the \(k=4\) Gaussian term,
while the uniform error in (7) is \(O(q^{3/2})\) throughout.
Thus completed-target Cauchy again proves a squared mean
\(O(q^{-1/2+2\eta})\). The two-eigenspace argument here is
specific to an involution and cannot be repeated verbatim
for arbitrary source-dependent coefficients on three
independent permutations.


## All four binary-block orientations with separate source scales

Let \(G=\langle(12),(34)\rangle\), acting by permutation matrices, and
let \(J\subset G\) consist of three or four distinct orientations.
Relabel targets to put the identity in \(J\). For arbitrary
\(b_\sigma(P)\in\mathbb F_q^\times\) and arbitrary full-source linear
terms \(A_{\mathbf u}(P)\), put
\[
 Z_{\mathbf u}(P)=\sum_{\sigma\in J}u_\sigma b_\sigma(P)\sigma P,\qquad
 B_{\mathbf u}=\sum_{P,Q}\alpha(P)\beta(Q)
  e_q\!\left(Z_{\mathbf u}(P)\cdot Q^{\odot 2}
                      +A_{\mathbf u}(P)\cdot Q\right).
\]
Under the same smooth level and two-coordinate marginal assumptions
as above,
\[
              \mathbb E_{\mathbf u}|B_{\mathbf u}|^2
                      \ll q^{-1/2+2\eta}.                        \tag{10}
\]
The individual source scales are independent of the averaging
variables \(\mathbf u\); the lower-linear coefficients need not
be. Unlike a fixed-coefficient change of axes, (10) does not assume
one common leading operator on all sources.

Here are the extra details for the completely zero quadratic
Gram term in (7). Decompose the source representation into
\(E_0\oplus E_1\oplus E_2\), where \(E_0\) is the two-dimensional
space constant on each block, and \(E_1,E_2\) are the two
one-dimensional within-block antisymmetric spaces. Their
characters on \(G\) are \(\chi_0=1,\chi_1,\chi_2\). We may
remove sources with any zero projection to these spaces: for
\(E_1,E_2\) this is a raw residue pair equality and for \(E_0\)
it implies at least one raw residue pair opposite. The source
mass removed is \(O(q^{-1+\eta})\). For each source and
each \(i\) remove \(\mathbf u\) with
\[
                  \sum_{\sigma\in J}u_\sigma b_\sigma(P)
                                               \chi_i(\sigma)=0 .
\]
The mean removed mass is \(O(q^{-1})\). This deletion is separate
on the source side and costs an admissible mean squared error.

For a retained source pair \(P,P'\), write
\(D_\sigma=\sigma(b_\sigma(P)P-b_\sigma(P')P')\)
and let \(r=\dim\operatorname{span}(D_\sigma:\sigma\in J)\).
Pairs on a common ray have probability \(O(q^{-2+\eta})\)
since the ray meets the smooth nonzero level at at most three
points. Off these pairs all \(D_\sigma\) are nonzero.
If \(r\ge2\), the full leading equality
\(\sum_\sigma u_\sigma D_\sigma=0\) has probability at most
\(q^{-2}\). If \(r=1\), letting \(D=D_{\mathrm{id}}\), every
\(\sigma^{-1}D\) belongs to \(\mathrm{span}(P,P')\). The
three vectors of character values \((1,\pm1,\pm1)\) at
any three distinct binary-block swaps are independent in
characteristic \(q>3\). Therefore if the three projections of
\(D\) were all nonzero, their orbit would span three dimensions,
a contradiction. For an \(i\) whose projection of \(D\) is zero,
the nonzero projections of \(P,P'\) now imply
\[
                 b_\sigma(P')/b_\sigma(P)
                      =b_{\mathrm{id}}(P')/b_{\mathrm{id}}(P)
                     \qquad(\sigma\in J).
\]
Indeed the same projection of \(\sigma^{-1}D_\sigma\) is zero.
Consequently \(D_\sigma=\big(b_\sigma(P)/b_{\mathrm{id}}(P)\big)
\sigma D\). Its membership in the fixed line through \(D\)
forces \(D\) to lie in just one of the three character spaces.
Full equality would then force that space's effective
coefficient at \(P\) to vanish, already removed. Hence the
full leading coincidence probability is \(O(q^{-2+\eta})\).

For two specified coordinates of \(Z_{\mathbf u}(P)-Z_{\mathbf u}(P')\),
either some equation is nonzero in \(\mathbf u\) (probability
\(O(q^{-1})\)), or both equations hold already in the identity
column. The latter forces the two raw residue coordinates of
\(P'\) to be proportional to those of \(P\), and so has
probability \(O(q^{-1+\eta})\), including the fixed point
\((0,0)\). This bounds the two- and three-zero Gaussian
terms of (7). The full equality bound handles the four-zero
term; zero or one zero coordinate needs no source saving.
Thus the absolute completed-target Gram mean is \(O(q^{3/2+\eta})\).
Multiplying by the target squared norm \(O(q^{-2+\eta})\)
proves (10). This result is a frequency-mean bound on the
separable true stock transfer, not a positive supply of a
specific third reading.

