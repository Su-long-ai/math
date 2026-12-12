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
