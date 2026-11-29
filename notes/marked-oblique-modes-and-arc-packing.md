# Oblique signed windows and a packing limit for marked-frequency TT*

This note keeps the actual marked phase from [the marked-length comparison](marked-length-modular-test.md). It proves a signed comparison on broad oblique windows among the primitive modes. It also gives a separate limit on transferring the pairwise-difference hypothesis in the [narrow major-arc argument of discussion #6162](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/6162).

## 1. Exact signed comparison on oblique CRT windows

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|\ge M^\kappa$ for fixed $\kappa>0$, and fix an integral cubic $P$ of degree three. As usual the first three nonzero signed chord values give $m=v_1-v_2+v_3$. A selected marked pair $(x,y)\in A^2$ has length $p=x-y\ge P_0\ge1$, $v=P(x)-P(y)\ne0$ and $\Delta=m-v$. Let $K_{\rm len}$ be an upper bound on the number of selected endpoint pairs at any one length; always $K_{\rm len}\le n$. Let $T_p$ count the exact marked tuples at length $p$ (including all selected marks at that length).

Choose sieve primes $\mathcal P\subset[n,2n]$ of cardinality $Z\asymp n/\log n$. For $j_0\in\{1,2\}$ let $D$ be the product of $j_0$ ordered distinct sieve primes. Use the normalization $Z^{-j_0}$ on this collection. Consider only terms with $(p,D)=1$. By CRT write
$$
 a/(pD)=b/p+c/D\pmod 1,\qquad b\bmod p,\quad c\bmod D .
$$
We restrict to $(c,D)=1$. For each $p,D$ choose any union $\mathcal B_{p,D}$ of gcd classes among residues $b\bmod p$ (for example $(b,p)=1$ or $(b,p)<R_0$). All choices below are made independently of the unknown first six endpoints.

Fix integers $\lambda,\mu$ with $\lambda\ne\mu$. For each $p,D$ choose any circular interval $I_{p,D}$ and let $W_{p,D}$ be its indicator. One can instead use any real or complex window with uniformly bounded supremum and total variation. Use the multiplier
$$
 W_{p,D}(\lambda b/p+\mu c/D)
$$
in the signed Fourier expansion with the actual marked phase, restricted to $b\in\mathcal B_{p,D}$ and $(c,D)=1$. Denote this entire contribution by $\mathcal S_W(D)$. Write
$$
 \rho_W(p,D)=\frac1{pD}
     \sum_{\substack{b\in\mathcal B_{p,D}\\ c\bmod D,\ (c,D)=1}}
        W_{p,D}(\lambda b/p+\mu c/D)
$$
for its normalized weight on the eligible modes. Then
$$
 \boxed{\
 \mathbb E_D\left|\mathcal S_W(D)
       -\sum_{\substack{p\\(p,D)=1}}\rho_W(p,D)T_p\right|
 \ll_{P,\kappa,\lambda,\mu,\eta}
 M^\eta\left(\frac{K_{\rm len}n^6}{Z^{j_0}}
                    +\frac{n^6}{P_0}+n^4\right).
 \ } \tag{1}
$$
Constants also depend on the uniform window bound. This is at $O(M^\eta n^5)$ for $P_0\ge n$ if $j_0=1$ and $K_{\rm len}$ is subpower-sized, or if $j_0=2$ for arbitrary $A$. The case $P_0\asymp M$, $n\asymp\sqrt M$ counts genuinely long marked chords.

The coprimality exclusion $(p,D)=1$ is legitimate for applying this method to the complete marked comparison at target cost. For each fixed $p$ at most $O_\kappa(1)$ sieve primes divide $p$, so its exact share over the excluded moduli is $O(T_p/Z)$. Their false exact-congruence count is no larger than the full false count in [the original marked comparison](marked-length-modular-test.md). This argument does not claim a termwise absolute bound for every Fourier subslice on non-coprime moduli.

For example the window $b/p-c/D\in I_{p,D}$ twists both CRT coordinates, instead of taking a bounded family of affine classes modulo divisors of $p$. Equality (1) bounds its signed contribution after subtracting its **exact** density-weighted share. Equivalently one may center the window over just the eligible finite grid; its centered signed contribution is then target-scale. It does not bound the entire primitive expansion independently of the true count $T_p$.

### Proof of the signed comparison

On the finite $pD$-grid expand the window in frequencies $j$ with $|j|\le pD/2$. The Fourier coefficients satisfy $|\widehat W_{p,D}(j)|\ll(1+|j|)^{-1}$; for an interval this follows from geometric summation, and the bounded variation version follows by summation by parts. All estimates below use this common envelope, so $I_{p,D}$ may depend on both indices. The multiplier for frequency $j$ is $e(j\lambda b/p+j\mu c/D)$.

The indicator for $\mathcal B_{p,D}$ has a divisor expansion as a linear combination of $1_{d\mid b}$, $d\mid p$, with coefficients of absolute value at most $\tau(p)$. This is the usual Möbius expansion of each gcd class. For each of those terms put $t=p/d$. Complete orthogonality in $b/d$ and the squarefree sieve-prime Ramanujan sums in $c$ give the **exact** individual-tuple identity
$$
 \frac1{pD}\!
 \sum_{\substack{b\bmod p,\ d\mid b\\c\bmod D,\ (c,D)=1}}
       e\!\left(\frac{b(\Delta+\lambda j)}p+
                 \frac{c(\Delta+\mu j)}D\right)
 =\frac1d\,1_{t\mid m+\lambda j}
      \prod_{q\mid D}\left(1_{q\mid\Delta+\mu j}-\frac1q\right).
 \tag{2}
$$
Here $p\mid v$ is essential for the first indicator. All $\Delta=0$ terms before estimating (2) give exactly the $\rho_W T_p$ term in (1).

**Nonresonant false tuples:** $\Delta+\mu j\ne0$. For a fixed first-six tuple, marked pair and frequency $j$, the nonzero integer $\Delta+\mu j$ has polynomial size in $M$. The sum over sieve primes of $1_{q\mid\Delta+\mu j}+1/q$ is bounded by $O_{P,\kappa,\mu}(1)$, so the averaged absolute product in (2) is $O(Z^{-j_0})$. If $m+\lambda j\ne0$, first fix the six endpoints and $j$. The choices of $t$ are the divisors of this nonzero integer. Each $d$ then fixes $p=td$, allows at most $K_{\rm len}$ marked pairs, and is weighted by $1/d$; the sum in $d$ is harmonic. This gives $M^\eta K_{\rm len}n^6/Z^{j_0}$ after summing the harmonic envelope in $j$. If $m=-\lambda j$, there are at most $O_\eta(M^\eta n^4)$ choices of the six endpoints for each $j$. Indeed the nonzero chord kernel is $|F|^2-O_P(n)$ with $F(\alpha)=\sum_{x\in A}e(\alpha P(x))$, and the absolute sixth moment is bounded by the fourth moment times the square of the supremum. The fourth moment is divisor-bounded at $O_{P,\eta}(M^\eta n^2)$. Appending all at most $n^2$ marked pairs and applying $\sum_{d\mid p}\tau(p)/d\ll_\eta M^\eta$ costs no more than the preceding error. These estimates used only the envelope for $j$ up to $O(Mn^{j_0})$; the possibly different grid lengths cause no problem.

**Resonant false tuples:** $\Delta=-\mu j\ne0$. This case is absent when $\mu=0$, and otherwise has $j\ne0$. The arithmetic constraints become
$$
 v=m+\mu j,\qquad t\mid m+\lambda j,\qquad t\mid m+\mu j.
$$
Thus $t\mid(\lambda-\mu)j$ and $t\mid(\lambda-\mu)m$. If $m\ne0$, fix the first six endpoints. There are divisor-many $t$. For each $t$, the nonzero $j$ run over multiples of $t/(t,\lambda-\mu)$, and each $j$ fixes the nonzero marked value $v$. This fixes at most divisor-many endpoint representations in total, even when some lengths have many marked pairs. Because $1/d=t/p\le t/P_0$, the harmonic envelope on this progression of $j$ contributes at most
$$
 M^\eta\,\frac{t}{P_0}\,
    \frac{(t,\lambda-\mu)}{t}\log(2M)
 \ll_{\lambda,\mu,\eta} M^\eta/P_0
$$
per $t$; the product in (2) is bounded by one. Hence the cost for these resonances is $O_\eta(M^\eta n^6/P_0)$. If $m=0$, then $j=v/\mu$ is determined by the marked value and is nonzero. Summing the harmonic envelope over the nonzero values and divisor-bounded lifts, and $\sum_{d\mid p}1/d$, costs only $O_\eta(M^\eta)$ per six-endpoint tuple; the $O_\eta(M^\eta n^4)$ fixed-level bound applies. This concludes (1).

The diagonal angular direction $\lambda=\mu\ne0$ is materially different. The resonance condition no longer yields the divisors of $(\lambda-\mu)m$ or the progression spacing for $j$; windows in the ordinary angle $a/(pD)$ can contain unweighted shifted eighth collisions. Thus the oblique signed comparison does not prove a general bounded-variation selector theorem in the ordinary frequency coordinate.

## 2. A finite-band description in the actual marked phase

A separate useful selector is $W_{p,D}(c v/D)$, which uses the **actual** marked vertical value $v$ of each endpoint pair. Here $W_{p,D}$ is chosen per length/modulus as before, even when several marks share the length, and we use its discrete coefficients on the $D$-grid. Keep all other eligibility conditions from Section 1. For $j$ a Fourier frequency of $W$, let $T_{p,j}^{\rm mult}$ count the configurations at length $p$ with
$$
                             m=(1-j)v.
$$
The signed contribution $\mathcal S_W^{\rm phase}(D)$ satisfies
$$
 \mathbb E_D\left|
 \mathcal S_W^{\rm phase}(D)-
     \sum_{\substack{p\\(p,D)=1}}
      \frac{|\mathcal B_{p,D}|}p\frac{\varphi(D)}D
      \sum_{|j|\le D/2} \widehat W_{p,D}(j)T_{p,j}^{\rm mult}
 \right|
 \ll_{P,\kappa,\eta} M^\eta K_{\rm len}n^6/Z^{j_0}. \tag{3}
$$
As usual choose exactly one representative when the two endpoints of the Fourier index interval coincide. In (2) replace $\lambda j,\mu j$ by $0,jv$. The first indicator is $t\mid m$, and the sieve product is tested on the actual integer $m+(j-1)v$. When this integer is zero, $p\mid m$, so the sum over $b$ gives $|\mathcal B_{p,D}|/p$ exactly, while the unit sieve sum gives $\varphi(D)/D$. When it is nonzero apply precisely the nonresonant estimates from Section 1, with the same harmonic Fourier envelope, divisor enumeration for $m\ne0$, and the same separate cost for $m=0$. This proves (3) without applying an absolute value to the oscillatory summands before orthogonality.

For macroscopic $p\ge c_0M$ and sufficiently large $M$ depending on $P,c_0$, the leading term gives $|v|\gg_{P,c_0} M^3$, whereas $|m|=O_P(M^3)$. Thus $T_{p,j}^{\rm mult}=0$ for all but a fixed number of $j$, **uniformly in the sieve modulus**. The original count is $j=0$ and the entire zero level of the six-endpoint weight occurs at $j=1$. The latter is not an error term in (3): for the uncentered kernel it consists of the sixth-level coefficient times all marked pairs. If the six-endpoint kernel is exactly centered by deleting its zero Fourier coefficient, then the same proof gives (3) with $j=1$ deleted; this is a signed comparison and does not assert positivity of the centered kernel. The other fixed small multiples are still genuine unknown collision counts. Consequently the finite-band interface alone gives no bound on the original coefficient $j=0$.

## 3. The pairwise major-difference condition itself is a packing cut

For clarity consider $n\asymp\sqrt M$, one sieve prime, macroscopic lengths $p\asymp M$, and at most one marked pair per length. Keep $q\nmid p$, $q\nmid a$, and $\gcd(a,p)\le M^\theta$, where $\theta$ may be chosen as an arbitrarily small fixed exponent. Give each eligible atom $a/(pq)$ weight $1/(Zpq)$. The total weight of a repeated rational is counted with all its occurrences. Distinct reduced atoms are $\gg M^{-3}$ separated, since their denominators are at most $O(M^{3/2})$. Each such atom has weight $O_\eta(M^{-2+\theta+\eta})$: the sieve prime divides its reduced denominator and has only $O(1)$ possible choices, and the gcd factor $\gcd(a,p)$ determines $p$ once this prime and the reduced denominator are fixed. In particular any interval of length $\gg M^{-3}$ has atomic mass $O_\eta(M^{1+\theta+\eta})$ times its length. The same estimate up to constants holds for intervals of any fixed positive length multiple of $M^{-3}$.

Define the wide difference region, with any fixed constants $C_0,C_1>0$, by
$$
 \mathcal D_M
 =\left\{\frac ar+\beta\bmod1:\ 1\le r\le C_0M,\ (a,r)=1,\
                              |\beta|\le C_1/(rM^2)\right\}.
$$
This is the region where the cubic complete-kernel estimate in [#6162, equation (4)](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/6162) applies. Let $\Omega$ be any set of the eligible discrete atoms with $\Omega-\Omega\subseteq\mathcal D_M$. Then
$$
                      \operatorname{mass}(\Omega)
                  \ll_{\eta,C_0,C_1} M^{-1/2+\theta+\eta}.
 \tag{4}
$$
In particular the trivial sixth-power supremum $O(n^6)$ already gives $O_\eta(M^{\theta+\eta}n^5)$ on such a subset. The assumption that allowed gcds are a sufficiently small fixed power is legitimate for this reduction, since the [marked comparison cuts larger gcds by an arbitrarily small-power threshold](marked-length-modular-test.md#frequency-cuts-that-already-pay-for-themselves). Formula (4) is only a statement about pairwise-good subsets, not a claim that all the near-primitive modes have small mass.

### Proof of the weighted Farey packing bound

Pick $u_0\in\Omega$ and assign to every $u-u_0$ a reduced rational approximant $a/r$ in the definition of $\mathcal D_M$. Choose a point $u_*$ whose assigned denominator $r_0$ is maximal, with approximant $a_0/r_0$. Every approximant $a/r$ realized in this way has $r\le r_0$. Since also $u-u_*\in\mathcal D_M$, there is some reduced $b/s$, $s\le C_0M$, with
$$
 J=(ar_0-a_0r)s-brr_0\in\mathbb Z,\qquad
 |J|\le \frac{C_1}{M^2}(r_0s+rs+rr_0)=O_{C_0,C_1}(1).
$$
Integer representatives of $b$ are chosen so the three errors are real after circle translation. Put $r=g v_1$, $r_0=g v_0$, $(v_1,v_0)=1$, so $v_1\le v_0$.

If $J=0$, the reduced denominator of the rational difference is $s=r_0v_1/k$ with $k=\gcd(av_0-a_0v_1,g)$. Indeed the numerator is coprime to $v_0v_1$. Also $(k,v_0)=1$, so for fixed $g,k,v_1$ the requirement $k\mid av_0-a_0v_1$ fixes one numerator class modulo $k$, with at most $r/k$ reduced numerators. As $v_1\le C_0Mk/r_0$, summing weight $1/r$ over these numerators and $v_1$ costs $O(M/r_0)$ for that $g,k$. Summing over the divisor choices gives $O_\eta(M^{1+\eta}/r_0)$.

If $J\ne0$, then $g\mid J$, so $g$ is bounded in terms of the fixed constants. Put $J'=J/g$. Modulo $v_0$ the equation for $J'$ reads $-a_0v_1s\equiv J'$, giving a single class for $s$ and at most $O(M/v_0)$ choices. For fixed $v_1,s$, reducing modulo $v_1$ gives $av_0s\equiv J'$; this allows at most $|J'|$ numerator classes modulo $v_1$ and at most $g$ times that many modulo $r$. Their total weight summed over $v_1\le v_0$, $g$ and nonzero bounded $J$ is $O((M/r_0)\log(2M))$.

Thus the sum of $1/r$ over distinct approximants is $O_\eta(M^{1+\eta}/r_0)$; it is trivially $O(r_0)$ as all denominators are at most $r_0$. The minimum is $O_\eta(M^{1/2+\eta})$. The approximants cover $\Omega$ by intervals of length $O(1/(rM^2))$, with common translate $u_0$; all these lengths are at least a fixed positive multiple of $M^{-3}$. The atomic-density bound gives (4).

Only the two differences to $u_0,u_*$ were required for (4). In particular every translate of the original narrow major arcs, on which all pairwise differences lie in $\mathcal D_M$, is already a trivial target-scale mass cut; its still smaller total length gives a stronger bound. This identifies why the direct pairwise transfer of the continuous major-arc TT* estimate does not cover a large fraction of the marked atoms. A further step would have to bound aggregate TT* with differences outside $\mathcal D_M$, or use cancellations across windows not reduced to the signed conditional comparison (1) or (3). None of these statements proves the full primitive contribution.
