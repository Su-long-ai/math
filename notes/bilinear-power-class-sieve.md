# A power-class sieve retaining two sparse factors

This is a conditional-stratum tool for the original eighth moment. It does not assert that a generic collision has a predictable power class. It differs from [the signed square-kernel comparison](signed-sieve-kernel.md): the sieved expression here is affine in the sum of two independent sparse factors, so the sparse endpoint membership can be retained in an exact finite-field operator bound without a uniformity hypothesis.

## 1. Weighted two-factor lemma

Fix integers $k\ge2$ and a height exponent $C>0$. Let $B,C'$ be integer multisets of polynomial height at most $M^C$, with arbitrary nonnegative weights allowed. Write their total masses as $b,c>0$, and their exact equality counts as $E_B=\sum_x w_B(x)^2$, $E_C=\sum_y w_{C'}(y)^2$, after aggregating identical values. If $u=a_1x+a_2y+a_0$ with nonzero integer $a_1,a_2$ and polynomially bounded coefficients, the weighted number of pairs with
$$
   u\ne0,\qquad |u|=d z^k\quad(z\in\mathbb Z_{>0})
$$
for any prescribed positive integer $d\le M^{O(1)}$ is
$$
 \boxed{\quad O_{k,C,\eta}\bigl(M^\eta(b\sqrt{E_C}+c\sqrt{E_B})\bigr).\quad} \tag{1}
$$
The constants are independent of shifts, coefficients and multiplicities. In the proof all uses of $M$ may be replaced by $2M$.

Absorb $a_1,a_2$ into the two weighted multisets: this changes neither masses nor exact equality counts. Take primes $p\in[Q,2Q]$ with $p\equiv1\pmod{2k}$, omitting the primes dividing $d$, and choose one order-$k$ multiplicative character $\chi_p$ on $\mathbb F_p^\times$, with value zero at zero. For $Q\ge K_k\log^3(2M)$ the prime number theorem in the fixed progression gives a set $\mathcal P$ of size $L\gg_k Q/\log Q$. Since $|u|$ has polynomial height, at most $O(\log(2M)/\log Q)$ of these primes divide a given nonzero $u$. The sign is irrelevant, because $-1$ is a $k$-th power modulo every chosen prime. Therefore
$$
   \mathbf 1_{|u|=dz^k,\,u\ne0}
   \ll L^{-2}\left|\sum_{p\in\mathcal P}\overline{\chi_p(d)}\chi_p(u)\right|^2 .
$$

Expand after inserting the weights. The terms with equal primes contribute $O(bc/L)$. For two distinct primes $p,q$, put $m=pq$. The product $\chi_p(x)\overline{\chi_q(x)}$ is a primitive Dirichlet character modulo $m$ by CRT. Its complete additive Fourier sums have absolute value either $0$ or $\sqrt m$ (the classical Gauss sum identity, also directly the product of the two nontrivial prime Gauss sums). Thus the convolution matrix $(\chi_p(r+s+a_0)\overline{\chi_q(r+s+a_0)})_{r,s\bmod m}$ has Euclidean operator norm at most $\sqrt m$; reflection and translation have norm one. Applying this to the **actual** residue weights, each off-diagonal term has absolute value at most
$$
        \sqrt{pq}\, \mathcal E_B(pq)^{1/2}\mathcal E_{C'}(pq)^{1/2},
 \qquad \mathcal E_X(m)=\sum_{r\bmod m}\left(\sum_{x\equiv r\bmod m}w_X(x)\right)^2 .
$$
For each $x\ne x'$, at most $O((\log(2M)/\log Q)^2)$ ordered pairs of the primes have $pq\mid x-x'$. This simple divisor observation does not require $B$ to be equidistributed at any particular modulus. On averaging pairs,
$$
  L^{-2}\sum_{p\ne q}\mathcal E_B(pq)\ll E_B+b^2\log^2(2M)/Q^2,
$$
and the same for $C'$. Cauchy--Schwarz in the prime average now bounds the pair count by
$$
 \ll \frac{bc\log (2Q)}{Q}
 +Q (E_B+b^2\log^2(2M)/Q^2)^{1/2}(E_C+c^2\log^2(2M)/Q^2)^{1/2}.
 \tag{2}
$$
Take $Q=K_k\log^3(2M)\min(b/\sqrt{E_B},c/\sqrt{E_C})$, rounding harmlessly. Both effective sizes $b/\sqrt{E_B},c/\sqrt{E_C}$ are at least one and at most the square root of the number of possible support values. Consequently the chosen $Q$ has polynomial height as required and (2) implies (1), in fact with a polylogarithmic loss for this lemma. The same result holds for $J$ prescribed classes with a factor $J$. The zero fiber, excluded in the character test, can be bounded separately by $\sqrt{E_B E_C}$ via Cauchy--Schwarz.

## 2. Target-scale consequences for cubic collisions

Let $A\subset[1,M]$, $n=|A|$, and fix an integer cubic $P(X)=\alpha X^3+\beta X^2+\gamma X+\delta$, $\alpha\ne0$. Write $U=3\alpha X+\beta$. The depressed-coordinate identity is
$$
   27\alpha^2P(X)= U^3+C_1U+C_0,qquad
   C_1=9\alpha\gamma-3\beta^2,\quad
   C_0=2\beta^3-9\alpha\beta\gamma+27\alpha^2\delta.
$$
So a signed two-root value $z=\varepsilon_1P(a)+\varepsilon_2P(b)$ has divisor-size multiplicity except possibly at the one exceptional value $27\alpha^2 z=(\varepsilon_1+\varepsilon_2)C_0$. To see this, put $U'=\varepsilon_1(3\alpha a+\beta)$ and $V'=\varepsilon_2(3\alpha b+\beta)$ and factor the adjusted value as $(U'+V')(U'^2-U'V'+V'^2+C_1)$. Its nonzero value gives divisor-many choices of $U'+V'$ and then a genuine quadratic. The exceptional value has at most $3n$ lifts by fixing $a$. Consequently every fixed two-root signed cubic multiset has mass $n^2$ and exact equality count $O_{P,\eta}(M^\eta n^2)$, as also follows from [Hughes--Wooley, Theorem 4.1, (4.1)](https://arxiv.org/abs/1911.12262). Both estimates allow repeated roots and arbitrary signs.

* **Prescribed class of the common block level.** Let $r_\ell$ count a four-root signed block with fixed signs and common value $\ell$. Its mass on $\ell$ whose nondegenerate fixed affine image lies in one prescribed $k$-th power class is $O_\eta(M^\eta n^3)$, by (1) on two two-root factors. Also $\sup_\ell r_\ell\ll_{P,\eta} M^\eta n^2$: use a nonexceptional second-pair value when possible, and at the unique first-pair value leading to the exceptional second-pair value the product of multiplicities is $O(n^2)$. Thus the eighth-moment contribution from these levels is $O_\eta(M^\eta n^5)$, in every density range. A zero affine value costs $O_\eta(M^\eta n^4)$. Repeated roots in the block do not invalidate this count.
* **Class of a six-root partial sum.** Group it into two factors of three roots each. For $F_{P,A}(\theta)=\sum_{a\in A} e(\theta P(a))$, where $e(t)=\exp(2\pi i t)$, the mass of each factor is $n^3$ and its exact equality count is $\int_0^1|F_{P,A}|^6\ll_\eta M^\eta n^4$ by the fourth moment and the trivial sup-norm bound $n$. Thus (1) bounds the number of six-root choices with the prescribed class by $O_\eta(M^\eta n^5)$. The same bound follows by grouping two plus four: the four-root equality count is at most $M^\eta n^6$ by the same interpolation. In an eight-point collision the remaining two roots have a prescribed signed cubic sum. If that completion is not exceptional, each selected partial sum has divisor-many lifts. The exceptional completion itself costs at most $M^\eta n^5$ even without a power-class condition: the six other roots now have a prescribed signed sum, contributing at most the geometric mean of their two three-root equality counts, $M^\eta n^4$, and there are at most $3n$ exceptional completion pairs. The affine-zero fiber of the original class test also has at most $M^\eta n^4$ six-root choices by the same Cauchy--Schwarz argument. This gives a second target-scale subcount, without any density assumption and for the fixed general cubic.
* **Grid outer offsets, including offsets from four roots.** After fixing the other four outer roots and any known auxiliary data independent of the two remaining roots, a nonconstant affine combination $a_1x^3+a_2y^3+a_0$ with $a_1a_2\ne0$ can lie in one prescribed nonzero power class for at most $M^\eta n^{3/2}$ choices. Thus imposing such a condition on the anchored sextuple in a $K_{3,3}$ saves $n^{1/2}$ compared to the $n^8$ baseline. For example the square or cubic class of a nontrivial shifted difference of two offsets is useful when the shift and class are both already supplied. Similarly, in a box over several levels, condition on all but one level and all outer roots. The remaining level has the value of one unknown companion chord plus a fixed offset; a prescribed class of its nonconstant affine transform therefore costs at most $M^\eta n^{3/2}$ possible marks instead of $n^2$. A test of several such independent pairs of input variables permits repeated use of (1) provided the classes and coefficients have the stated triangular independence.

## 3. The conditional-modulus frontier

The elementary Gauss calculation also applies after conditioning on a second modulus $h$, when $p,q\nmid h$. For example restrict the pair to $x+y\equiv w\pmod h$ and then apply (1) within each of the two matched residue buckets; retain the product of their actual masses and equality counts. A helpful point is that individual bucket supports need not look uniform: the prime average still applies to their distinct values. But if both matched buckets are essentially singleton **as value supports**, (1) saves nothing. In particular one cannot use a modulus $h$ selected as an unknown chord length, sum each bound over all $h$, and claim that divisibility by $h$ paid for that sum. When $h$ depends on the summed inputs, the operator's two independent weighted vectors may be lost. To extend (1) to the whole primitive remainder one needs either independently predicted classes/coefficient data, or a genuine new average coupling the actual length moduli to the residue-bucket equality counts. The proof uses no assertion of an unweighted asymptotic for those moving sets.

## 4. Polynomial detectors in place of a power-class detector

The proof uses only two properties of each local detector $K_p(u)$: a bounded value with fixed positive sign at every tested integer value, for almost all chosen primes; and
$$
  \left|\sum_{u\bmod p}K_p(u)e(au/p)\right|\ll_D\sqrt p
$$
for every frequency, **including** $a=0$. Then the two-prime Fourier bound is the product of the one-prime bounds, and the rest of (2) is unchanged.

**Nonlinear power tests.** For instance, let $F\in\mathbb Z[X]$ have fixed degree and polynomially bounded coefficients, and assume it is not a scalar times a $k$-th power over $\overline{\mathbb Q}$. In (1) one may replace the test $|u|=dz^k$ by $|F(u)|=dz^k\ne0$. Factor $F$ into pairwise coprime squarefree factors with their multiplicities over $\mathbb Q$. Away from the primes dividing the leading coefficients, their nonzero discriminants, finitely many pairwise resultants, or $kd$, the factorization keeps the non-$k$-power condition over $\overline{\mathbb F}_p$. Since the degree is fixed, these integers have polynomial height, hence discard only $O(\log(2M)/\log Q)$ chosen primes. Use $K_p(x)=\overline{\chi_p(d)}\chi_p(F(x))$. The classical complete Weil bounds for multiplicative characters and for their mixed additive twists (for example [Mérai--Shparlinski--Winterhof, Lemma 3.1](https://arxiv.org/abs/2211.08452)) give the required bound, uniformly in the coefficients and in $a$. The boundedly many zero values of $F$ can be counted separately by the zero-fiber bound. Thus a bounded-degree algebraic expression in one common level or in one six-root partial level may be used in Section 2, not just the level itself.

**Fixed cubic images.** The same pair count holds if the criterion instead is $u=f(z)$ for some integer $z$, where $f$ is any fixed cubic with polynomially bounded integer coefficients and its leading coefficient is nonzero. Here the constants are uniform in the coefficients and no bound on $z$ is required for the detector. To see this, discard the primes 2 and 3 and those dividing the leading coefficient. Over the remaining fields use an invertible affine change on the input and output to depress and rescale the cubic to $g(z)=z^3+D z+C$. If the rational depressed linear coefficient is zero, this is already the pure cubic power test after clearing denominators; its exceptional single value is treated separately. Otherwise also discard the prime divisors of that coefficient's nonzero numerator and denominator, as allowed by polynomial height.

Put $\nu_p(u)=\#\{z\bmod p:f(z)=u\}$, and take
$$
       K_p(u)=-\nu_p(u)^2+4\nu_p(u)-2.
$$
Since $\nu_p\in\{0,1,2,3\}$, this is positive (at least one) at every $u$ having a lift and is negative at the no-lift values. For the Fourier bound, the transform of $\nu_p$ is a complete cubic additive sum at a nonzero frequency, and is exactly $p$ at zero frequency. For $\nu_p^2$ the transform splits into the diagonal, giving this same sum, and the conic
$$
                z^2+zz'+z'^2+D=0,
$$
with its at most two diagonal intersection points correctly subtracted. The conic is smooth as a projective curve when $p>3$ and $D\ne0\bmod p$; it has $p+1$ projective points over $\mathbb F_p$, with at most two at infinity. At a nonzero frequency use the complete additive Weil bound for $e(a g(z)/p)$ on this conic. Indeed it is a genus-zero curve, and $z$ has a simple pole at each point at infinity over the algebraic closure (the two distinct solutions of $z^2+zz'+z'^2=0$ have $z\ne0$). Thus $a g(z)$ has pole order three, not a multiple of $p$, and is not an Artin--Schreier coboundary. This is also the familiar rational-function Weil bound after parametrizing the conic. At zero frequency the transform of $K_p$ is $4p-(2p+O(1))-2p=O(1)$. These estimates survive the invertible affine changes. This proves the asserted uniform detector. No assertion about the image of a multidimensional moving cubic, or about a conjectural distribution of local solvability, is needed.

## 5. Separably moving power classes

The labels in (1) need not be globally fixed. Let the underlying first and second factor samples be labelled $X,Y$ with respective scalar values $x(X),y(Y)$ and positive integer labels $d_1(X),d_2(Y)$ of polynomial height. Count the pairs for which the class of $|F(a_1x+a_2y+a_0)|$ agrees with that of $d_1(X)d_2(Y)$ modulo $k$-th powers (ratios are allowed by using inverse character twists). Keep all multiplicities of the scalar values in $E_B,E_C$. The same bound (1) holds with constants independent of the label functions. In the expanding sieve each prime factor contributes a first-sample twist and a second-sample twist separately. After CRT, the absolute value of each residue-weight aggregate, even when labels vary inside the residue class or inside an exact scalar value, is bounded by the original nonnegative residue weight. Thus the Euclidean convolution estimate and its average are unchanged. At most divisor-many primes divide a given nonzero $F(u)d_1(X)d_2(Y)$, so the lower sieve detection also remains uniform. This retains the nonlinear test in Section 4, whose Fourier estimates depend on $F$, not the label functions.

For example, in the six-root cut the prescribed class can depend separately, and in arbitrary ways, on the two groups of three actual roots. A more direct application: the chords with $h=a-b\ne0$ and a prescribed power class of $|h|$, or with a class of $|h|$ required to equal the class of any positive separable expression $d_1(a)d_2(b)$, number $W\ll_\eta M^\eta n^{3/2}$. Apply (1) to the two single-root sets (or use the nonlinear detector for a fixed polynomial of $h$). This gives a target-scale [mixed energy removal](direct-energy-bridge.md#removing-a-structured-chord-family-even-in-mixed-collisions) whenever one nonzero chord is from this class: its fourth Fourier moment is $\ll_\eta M^\eta W^3\ll_\eta M^\eta n^{9/2}$ by the nonzero cubic difference divisor bound. More generally a union of at most $n^{1/6}$ such prescribed tests still has $W\ll M^\eta n^{5/3}$ and hence the same mixed removal scale $n^5$. The labels' positions are prescribed before counting, not chosen to fit the finished chord.
