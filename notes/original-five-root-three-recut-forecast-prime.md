# Five original roots pay the prime name of three recuts on a polynomial-scale positive stock

For \(f(x)=x^3+\kappa x\), this result works on the **single original eight-root pair** at its actual nonzero exact level \(t\), not on a collection of extra witness rows. It allows the usual fixed polynomial height for all inputs (and fixed degree); write \(L=M^{o(1)}\). Conditional on only one complete shore \(E\) and the head \(z\) of its partner, we obtain:

* one triple of globally fixed polynomial-height integer forecast values and original marked mass \(\gg B/(Q^2\log Q)\), where \(B\) is the original comparable-weight pair mass of hard rosters and \(q\in[Q,2Q]\) is the true fresh mark;
* alternatively an **oblivious** list of \(O(Q^2\log Q\log M)\) value-triples, chosen before knowing \(A\) or the rosters, hitting **every** exactly live eight-root pair by one of these triples;
* for each five-root prefix and each value-triple in question, a nonzero integer known from the prefix names the possible primes by its divisor list. Each named bank prime leaves **at most seven pairs of missing gap residues**, before the other three physical roots are read.

Here \(Q=n^\sigma\) is polynomial, \(M\le n^C\), and \(\sigma>0\) is fixed. For a hard width \(U\ge n^{1+\delta_0}\) there are only \(Ln/U=o(1)\) relative exact pair/row degeneracies as below. One can use \(2\sigma<\delta\) to retain a genuine above-\(n^5\) stock from a hypothesized \(B\ge n^{5+\delta-o(1)}\), but the loss \(Q^2\), the possible raw lifts at one small modulus, and the single-pair modulus-height gap have **not** disappeared. This differs from both the [oblivious polylogarithmic *single*-horizontal tests](original-oblivious-sparse-horizontal-tests.md) and the [four-complete-source name read](https://github.com/Su-long-ai/math/blob/74825997f903a98988e46f03ed92e3c0ffe5d315/notes/support-four-source-one-target-horizontal-prime-read.md): the new forecasts range over long polynomial intervals, run on three *recuts of the same original four roots*, and pay a quantified mass or menu cost. It is compatible with the [obstruction for one forecast even with five fixed real roots](https://github.com/Su-long-ai/math/blob/1034ad21bbbbd5da4f7fbb729d9abc2fd405de28/notes/support-fixed-roster-horizontal-prime-menu.md).

## Two of the three recuts already pin a degree-seven residue list

Write \(E=(x,y;u,v)\) with \(f(x)-f(y)-f(u)+f(v)=t\). Use the following three complete rewirings with identical \(t\):
\[
 E_1=(x,y;u,v),\quad E_2=(x,u;y,v),\quad E_3=(v,u;y,x).
\]
From them form \((j_i,k_i,g_i,p_i)\) as (upper gap, lower gap, upper score, product of gaps). The untouched partner is \(F=(z,w;l,m)\), with \(r=z-w,\ s=l-m,\ g=g_z(r)=f(z)-f(z-r)\). Its literal observations are
\[
 h_i=\frac{(g-g_i)(rs-p_i)}{(r-j_i)(s-k_i)}\pmod q,\qquad i=1,2,3.
\]
Restrict to the unit chart: all needed gaps, score/product differences and gap differences nonzero. For any proposed integer forecasts \(h_i\) put
\[
 A_i(r)=(g_z(r)-g_i)r-h_i(r-j_i),\qquad
 B_i(r)=(g_z(r)-g_i)p_i-h_i k_i(r-j_i).
\]
At a match \(A_is=B_i\), and \(B_i-k_iA_i=-k_i(g_z-g_i)(r-j_i)\ne0\). Thus \(A_i\ne0\) at a live solution and \(s\) is recovered from \(r\). Meanwhile
\[
 R_{12}(r)=A_1 B_2-A_2 B_1
\]
has degree seven and leading coefficient \(p_2-p_1=(y-u)(x-v)\). On a four-distinct source this is a nonzero integer, and we exclude its divisor-many bank primes. Consequently there are at most seven possible \(r\)'s mod \(q\) and one \(s\) for each. This scalar bound is uniform even for special forecast values on the live chart; there is no assumption of an invertible generic resultant at the measured prime.

## A prime read from the prefix (before the partner tail)

For each fixed \(E,z\), form the three **rational functions** in independent variables \(r,s\) displayed above. There is a nonzero integer polynomial \(\Phi_{E,z}(Y_1,Y_2,Y_3)\) of absolutely bounded degree and coefficient height \(M^{O(1)}\) annihilating them. One concrete construction is to clear the product of denominators to a common power from all monomials in the three functions of total degree \(\le d\). There are order \(d^3\) monomials and only \(O(d^2)\) bivariate coefficients because numerator and denominator bidegrees are bounded. Fix a sufficiently large absolute \(d\); a nonzero integer kernel vector is available by fixed-size minors. Fix such a vector deterministically for every valid prefix, without any partner information beyond \(z\). This construction does not require the parameters to be generic and preserves the identity after reduction on the open chart. In particular, at any actual three-forecast hit,
\[
                 q\mid\Phi_{E,z}(h_1,h_2,h_3).
\]
Choose the forecasts so that this last integer is **not zero over \(\mathbb Z\)** for any of the at most \(O(M^5)\) allowed prefixes. Then all its possible bank prime divisors are known from exactly the five physical roots and the common forecasts, with \(O_{C,\sigma}(1)\) choices. A sixth root has not been silently used.

## Real positive supply, with both cost options

Independently choose each \(h_i\) uniformly from a common integer interval \([H,2H]\), say \(H=(2M)^{20}\). Increase this fixed exponent if necessary to dominate \(M^5Q\) and \(Q^2\). Call a triple legal when it avoids the characteristic-zero zeros of all the chosen prefix polynomials.

For an exactly live physical pair, all but \(O_{C,\sigma}(1)\) bank primes avoid its nonzero polynomial-height factors, including \(t,p_2-p_1\) and all recut axis/unit factors. At any such \(q\), the chance of a triple hit is \(\asymp q^{-3}\). Conditional on this *particular* hit, each integer forecast is still sampled independently from an arithmetic progression of length \(\gg H/Q\). The elementary polynomial root bound on a Cartesian product makes the conditional probability of an illegal triple \(O(M^5 Q/H)=o(1)\). Thus legality does not eat the small positive main term. Distinct primes' unconditioned joint-hit probability is \(O((qq')^{-3})\), by CRT in the same long interval. First and second inclusion–exclusion therefore show, **for every** exactly live pair, that the probability of at least one hit by a legal triple is \(\gg1/(Q^2\log Q)\). This proof does not multiply three marginal bounds for one common prime.

Weight this statement by the original true pair mass before selecting the forecasts. At least one legal forecast triple has the first advertised stock. For the universal version pick \(K=DQ^2\log Q\log(2M)\) independent triples; the probability of missing a fixed eligible pair is at most \(e^{-cK/(Q^2\log Q)}\). A union bound over \(O(M^8)\) possible raw octets works for fixed sufficiently large \(D\); discard illegal triples. The final menu uses no data-dependent test values. Its size is not polylogarithmic.

For the hard-roster formulation use the original positive nonzero-score charts and comparable weights. Fix any complete source. At fixed \(t\) the four partner scalar marginals \(r,s,g,rs\) have at most \(Ln\) exact physical lifts each: a fixed gap gives one free root and a divisor lift of the other nonzero score, a fixed score gives divisor lifts on both shores, and a fixed gap product gives divisor-many pairs of gaps and one free root. Each exclusion against the three fixed source values costs \(Ln\). Internal source collisions between opposite signs cancel one pair and leave a fixed binary score; equal roots at equal signs leave one free root and a fixed nonzero binary sum (a zero remainder is a bounded exceptional root with \(O(n)\) lifts). This is also \(Ln\); the same statements allow the fixed polynomial's bounded critical/zero fibres in the usual strict chart. For clarity, the binary sum \(f(a)+f(b)=(a+b)(a^2-ab+b^2+\kappa)\) and the analogous difference factorization are the divisor input. The estimates do not assert robustness to arbitrary adversarial pair weights after the mark is observed.

**What is still missing.** \(r\bmod q\) does not equal the actual \(w=z-r\). Once the actual \(w\) is supplied, the partners \(l,m\) have a known nonzero cubic score and hence divisor-many lifts; without it, the original \(A\)-occupancy of a residue class is still present. Neither the single small polynomial-scale mark nor the \(Q^2\)-size alternate global menu crosses arbitrary integer height for free. No signed lower bound or unrestricted scalar closure follows.

**Reproducible exact fixture.** For \(f=X^3\), use \(E=(19,21;6,14)\), \(F=(97,45;99,53)\): all eight physical roots are distinct, \(t=126,\ z=97,\ q=101\). The three source data are \((-2,-8,-2402,16),(13,7,6643,91),(8,2,2528,16)\), giving \(h=(87,100,64)\bmod101\). Exhausting all live residues using only the first two equations leaves exactly \((42,94),(52,46)\); the three leave the true \((52,46)\). In this example even the unsaturated integer resultant in \(r\) of \(R_{12},R_{13}\) is nonzero (77 decimal digits), divisible by 101; their reduced gcd is \(r+49\). The abstract polynomial identity rather than this unsaturated example is used in the general proof. The receiver and its conditional averaging/legality argument were independently checked.
