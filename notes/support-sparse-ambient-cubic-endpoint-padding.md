# A sparse non-AP ambient alphabet around a genuine cubic endpoint

This is a probabilistic construction of an actual pure-cube input of size \(n\), raw height \(\asymp n^2\) and difference-set size \(n^{2-o(1)}\), such that even \(n^{o(1)}\) short progressions cannot contain a positive proportion of the **ambient** raw roots. Its original eighth moment is \(n^{5-o(1)}\), and a positive share of that actual moment has mutually disparate gap fields at every balanced recut, including the two matchings inside each row. The witnessing moment lives in a sublinear core. This does not claim that the moment's own population escapes all progression covers, or that the fifth-power conjecture is false.

## 1. Input from the real endpoint and its scope

Write \(T_k(C)=\int_0^1|\sum_{x\in C}e(x^3\theta)|^k\,d\theta\). The [primary Brüdern–Wooley paper, Theorem 2, p. 2](https://deepblue.lib.umich.edu/bitstream/handle/2027.42/135494/plms0089.pdf?sequence=1#page=2) gives, for actual \(H^\eta\)-smooth numbers \(B\subset[1,H]\) with a suitable fixed \(\eta>0\), \(\#B\asymp_\eta H\) and
\[
        T_{31/4}(B)\ll_\eta H^{19/4}.
\]
The moment has no \(H^\epsilon\) loss in this range. The smoothness exponent is fixed, so the paper's lower smoothness threshold is eventually met. In particular \(T_8(B)\ll_\eta H^5\), and actual four-score support of length \(O(H^3)\) gives \(T_8(B)\gg_\eta H^5\).

For clarity the [actual all-recut endpoint theorem](https://github.com/Su-long-ai/math/blob/beb2515963569e5346339e8eaa38dc09ea995a62/checkpoints/original-fifth-scale-all-recuts-disparate-quadratic-fields.md#3-external-fractional-smooth-cube-moment-upgrades-to-bounded-internal-gcd-and-full-fifth-scale-fourth-order-products) provides a fixed positive share with the required raw difference properties. The calculation was independently checked: any four signed physical slots have count \((q_c)\) with \(\sum q_c^p\ll H^{p+3}\) by Hausdorff–Young, \(p=31/15\), \(p'=31/16\), \(4p'=31/4\). A true bad four-slot population of cardinality \(\xi H^4\) then transfers to at most \(O(\xi^{1/16}H^5)\) octets by splitting \(q_c\) at \(H\xi^{-15/16}\). It handles any sign split into four slots, since the signed degree-four polynomial has modulus \(|F|^4\). In particular a prescribed pair of distinct raw gaps with gcd above a large constant costs \(O(H^4/K)\) four-slot occurrences: for incident gaps choose the common raw root and two nonzero multiples of the named divisor for its two mates, not two independent raw differences. Together with the similarly priced short-gap and square-divisor conditions, this leaves an \(\Omega(H^5)\) population with all 28 gaps macroscopic and all pairwise original gcd and square divisors bounded at the normalized scale. We use the existing smooth-core theorem, not a smooth-\(T_s\) estimate on an arbitrary ambient subset.

## 2. Randomly disperse almost all raw letters without paying an eighth-scale error

Let \(H\) be a large integer between \(n^{1-o(1)}\) and \(n\), choose a prime \(d>3\) with \(n^2/H<d<2n^2/H\), and put \(M=3n^2\). Set \(C=d B\) and draw an \((n-|B|)\)-element set \(R\) uniformly without replacement from
\[
                    [1,M]\setminus d\mathbb Z .
\]
The actual input is \(A=C\cup R\). The construction is existential: all estimates hold on an event of high probability. Homogeneous cubic dilation gives \(T_k(C)=T_k(B)\) by the integer torus covering. It preserves every product of an even number of raw gaps as a rational squareclass, hence the exact normalized field and cross-ratio conclusions for the original core octets. It does **not** preserve unnormalized raw gcds or turn these octets into high-field examples relative to the full \(M^2\). When \(B\) contains 1 and 2 (as it does for large \(H\)), the difference lattice is primitive: \(d\in C-C\), and any outlier \(z\notin d\mathbb Z\) gives a real difference \(z-d\) coprime with prime \(d\). Also \(\max A\asymp M\) with high probability.

The gain is that an almost entirely arbitrary ambient population does **not** add appreciable exact octet mass:
\[
                    T_8(A)=T_8(B)+O(n^{9/2+o(1)}).             \tag{1}
\]
An outlier label is *active* in an actual octet if its multiplicity on the plus side differs from that on the minus side; its nonzero signed net multiplicity \(a\) has \(1\le |a|\le4\).

* If exactly one outlier is active, all other outlier contributions cancel and the core cubes are all multiples of \(d^3\). Its raw value \(z\) would satisfy \(d^3\mid az^3\), impossible since \(d>3\) is prime and \(z\notin d\mathbb Z\).
* If at least two distinct outlier labels are active, fix the abstract pattern of the eight slots and all actual roots other than two such labels, whose conditional joint law is uniform over the eligible remaining distinct ordered values. The last equation is \(a x^3+b y^3=N\) with fixed \(a,b\in\{\pm1,\pm2,\pm3,\pm4\}\), and has at most \(M^{o(1)}\) completions. When \(N=0\) distinct positive \(x,y\) have none: a reduced positive rational cube with numerator and denominator both at most four equals one. When \(N\ne0\), multiply by \(a^2\) and put \(X=ax\), \(Y=y\). If \(a^2b\) is a cube, factor the resulting difference or sum of two integral cubes and use divisors. Otherwise \(K=\mathbb Q(\theta)\) for \(\theta^3=a^2b\) is one of finitely many fixed cubic fields; \(N_{K/\mathbb Q}(X+\theta Y)=a^2N\). Each ideal of the polynomial-height absolute norm has only subpower multiplicity of choices, by prime ideal factorization. Its relevant generators are also only subpower many: the three embedding magnitudes are polynomially bounded above, and bounded below by a negative fixed power from their nonzero norm; Dirichlet's unit lattice of the fixed field in the corresponding logarithmic box contributes \(O((1+\log M)^2)\). This includes arbitrary same- and opposite-sign nonzero multiplicities, with no assumption that the eight raw roots are globally distinct. The probability for the two outlier slots is therefore \(M^{-2+o(1)}\); over \(O(n^8)\) symbolic choices the expected number of these actual octets is \(\ll n^{4+o(1)}\).
* If all outlier labels cancel but the octet uses some outliers, let \(h\ge1\) be the total number of outlier occurrences on each sign side. The signed outlier multisets coincide and contribute \(O(n^h)\) choices after naming slots, not \(O(n^{2h})\). The other actual roots contribute at most \(T_{8-2h}(B)\). The classical cubic complete-interval estimates \(T_6([H])\ll H^{7/2+o(1)},T_4([H])\ll H^{2+o(1)},T_2([H])=H,T_0=1\) apply to these even moments by positivity. For \(h=1,2,3,4\) the total is thus \(O(n^{9/2+o(1)})\). One may modestly strengthen the \(h=1\) bound by interpolating the smooth-core fractional bound with \(T_4\).

Markov on the active-outlier count (for instance at \(n^{4.4}\)) and the deterministic cancellation bound establish (1). The proof uses a genuine once-sampled raw set, not independent choices at each role in an octet; the two random values in the bound are distinct outlier labels and are sampled without replacement. A sublinear core \(H=n^{1-o(1)}\) makes the error power-small *relative* to \(T_8(B)\asymp H^5\).

## 3. The whole raw input has many differences and no short ambient cover

For the same random draw,
\[
 E_+(R)=\#\{a+b=c+d:a,b,c,d\in R\}\ll n^{2+o(1)}
\]
with high probability. Indeed distinct labels satisfying the one linear equation cost \(O(1/M)\) by conditioning one value, giving \(O(n^4/M)=O(n^2)\) in expectation; repeated-label cases are diagonal or have at most three free labels and are no larger. Markov and Cauchy yield \(|A-A|\ge|R-R|\gg n^{2-o(1)}\).

Uniformly for all nonconstant integer progressions \(I\) with \(W\) terms, the random set satisfies
\[
                    |R\cap I|\ll n W/M+\log n .                \tag{2}
\]
This follows by a hypergeometric tail and a union bound: truncate to \([1,M]\); there are \(O(M^3)\) relevant progressions by start, step, and truncated number of terms. A progression with at most one possible integer point has no difficulty. It is enough to use the elementary binomial coefficient bound for the probability that a given \(k\) of its eligible off-\(d\mathbb Z\) positions are selected. One constant in (2) serves all lengths and choices, including late choices. The high-probability events for (1), height, raw energy and (2) therefore have a common realization.

Take \(H=\lfloor n\exp(-\sqrt{\log n})\rfloor\). Then \(C=o(n)\), while \(T_8(A)=n^{5-o(1)}\) and asymptotically all actual scalar mass uses only the smooth core. For **any** fixed \(\epsilon>0\), a union of \(J=n^{o(1)}\) arithmetic progressions with total at most \(n^{2-\epsilon}\) terms contains at most
\[
           H+O(n\cdot n^{2-\epsilon}/M+J\log n)=o(n)
\]
of the original raw roots. This is stronger than merely avoiding a bounded number of linear-size progressions or appending a primitive singleton: the assertion is about every adaptive union in this range and about a genuinely large raw difference set. At a fixed fraction \(H=\lfloor\gamma n\rfloor\), one instead has \(T_8(A)\asymp_\gamma n^5\), and any such union contains at most \(\gamma n+o(n)\) input roots. The constant \(\gamma\) can be as small as desired before choosing the family, not \(o(1)\) while also retaining an absolute fifth-scale lower via this padding construction.

The original cross-recut field separation of the core therefore persists on a positive share of the actual moment of this sparse ambient example. The proof is deliberately not a claim of *distributed* endpoint mass among the outliers: their mixed-equality count is the error in (1). This distinction is essential when testing an attempted inverse theorem for an actual high-mass root **subalphabet** rather than for the entire raw input.

## Exact GitHub Actions receipt

[Run 48872269215, job 150291630953](https://github.com/Su-long-ai/math/actions/runs/48872269215/job/150291630953) passed at test commit `a565ec4d2b88ea399666e79976d1514f9a2fb74e`. The [script](../experiments/support-sparse-ambient-cubic-endpoint-padding.py) used two genuine private (c=2) rows to ensure the mixed case is not vacuous: a 16-root fixture had 1,152 exact octets with four net-active outliers and none with one, and the independent canceled-multiset ledger matched exactly in each slot-size class. A separate fixed sample of 39 primitive off-pitch outliers exhibited 1,247 distinct actual differences; the exact maximal hits of a raw AP of length 12, 39, and 100 were respectively 3, 5, and 6. The asymptotic padding conclusions follow from the moment and sampling proofs, not from this finite calibration.
