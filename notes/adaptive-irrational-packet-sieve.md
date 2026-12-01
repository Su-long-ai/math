# Adaptive real-slope packet sieve on a genuinely leading cubic level

This is a necessary distributional condition for any counterexample, not a
scalar energy estimate. It controls a translation chosen *after seeing the
irrational rotation*, unlike fixed rational return averages.

Let F(alpha)=sum_{x in A} e(alpha P(x)), R(t) the nonnegative ordered count
of P(x1)+P(x2)-P(x3)-P(x4)=t, E4=R(0), E8=sum_t R(t)^2, n=|A|.
Let E be any measurable subset of {|F|>=V}, mu=|E|>0; for a leading
dyadic level assume mu V^8 >= E8/L. Let J<=M^D be a positive integer,
and on the continuous torus define
     
    B_J(theta)=sup_beta J^{-1} #{1<=j<=J : beta+j theta mod 1 in E}.

Measurability is automatic for the actual superlevels/dyadic levels in
question (finite unions of intervals and points).

**Claim.** There is a nonnegative H_J, independent of beta, such that

    B_J(theta) <= V^{-4}(4 E4 + 2(n^4-E4)/J + H_J(theta)),
    ||H_J||_2^2 <= C_{P,D,eta} M^eta E8/J.                      (1)

Consequently for ANY W of measure >=mu (in particular W=E or E-E)

    |W|^{-1} int_W ( B_J-(4 E4+2(n^4-E4)/J)/V^4 )_+^2
                         <= C_{P,D,eta} M^eta L/J.              (2)

All choices of beta(theta) are simultaneous. The original version without
a height cutoff has tau up to O_P(J M^3) instead. There are no hypotheses
on root heredity, GCD, slope rationality, root intervals, or E additivity.

Proof. Write K_h(u)=sum_{|j|<h}(1-|j|/h)e(ju)>=0, h=2J. Its mean is
1, K_h(0)=2J and its coefficients at j=1,...,J are >=1/2. Then

   J V^4 B_J(theta) <= 2 sup_beta sum_{|j|<h}(1-|j|/h)|F(beta+jtheta)|^4
     <= 4J E4 + 2 sum_{t != 0} R(t) K_h(t theta).

The last step used positivity of
K_h to discard the t-dependent phases e(beta t). Put
Z_J=2/J sum_{t!=0} R(t) (K_h(t theta)-1), and H_J=|Z_J|.
A nonzero Fourier index k of Z_J receives contributions only from
k=j t, 0<|j|<2J, with |t|<=O_P(M^3). The number of such pairs for a
fixed k is <=2 tau(|k|)=O_{P,D,eta}(M^eta). By Cauchy and Parseval,

   ||H_J||_2^2 <= C M^eta J^{-2} sum_{t!=0} R(t)^2 sum_{0<|j|<2J} 1
                 <= C M^eta E8/J.

The mean contribution before centering is exactly
2(n^4-E4)/J. This proves (1)–(2) with baseline
**4 E4 + 2(n^4-E4)/J**, or the weaker 4 E4 + 2n^4/J.
For nonnegative P-values not necessary; only bounded frequencies used.

The other elementary choice is power 2: replace R(t) by the genuine
ordered two-score difference multiplicity, E4 by the score equality count
D(0)<=3n, n^4 by n^2, and E8 in the variance by E4. This also works with
a modulus-1 coefficient on each root: dominate nonzero pair/fourfold
Fourier coefficients by their unsigned multiplicities before employing the
positive kernel. The arbitrary-coefficient version of the conclusion (2)
requires that the selected mu V^8 dominate the **unsigned** E8/L.

Near the critical n~sqrt(M), V~n: the two terms in the fourth-power
baseline after division are O(M^eta/n^2+1/J), and the conditional RMS
is O(M^{eta/2}sqrt(L/J)). For n^5 rather than n^6 excess and arbitrary V,
use the actual displayed formula rather than inserting V~n.

**Sharp limitation in trying to infer that one structured packet is
impossible.** For illustration, E a proper translate of a rank-one
progression of R widely separated intervals of radius w at k theta_0,
k=1,...,R. Take R>>J and the unshifted case, and insist on slopes that
stay in a width-w packet for J steps. At least cR/J distinct multiples
k theta_0 with k<=cR/J and slope uncertainty w/J work: each such
theta has B_J(theta)=1 (up to endpoint normalization). Their measure
is only asymptotic to Rw/J^2, i.e. order |E|/J^2, smaller than the
generic bound O(|E|/J) from (2). At fixed slope coordinates (a discrete
model without thickness loss) the available proportion is just 1/J.
Hence (2) rigorously excludes widespread dense moving packets, but neither
it nor true dual flatness excludes an isolated leading packet. A further
structural input specific to integer cubic scores or a different nonpacket
method is still required.
