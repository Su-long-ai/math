# A square sieve with a moving, separably predicted horizontal length

This is a target-scale cut, not an estimate for every possible actual length. It treats the true chord relation without choosing one globally fixed length. The condition is that the length factors through **two independent labels** supplied before the two completed endpoints are seen. See also [the one-coordinate power-class sieve](bilinear-power-class-sieve.md).

## Statement

Use two weighted collections of samples, each sample carrying an integer vector $(H,X)$. The labels, heights of all coordinates, and (when used) the affine offset $\kappa$ are polynomially bounded in $M$. A label need not be determined by the scalar $X$. Let $b,c$ be the total masses of the two collections. For each collection let $E$ be its exact vector collision count, and let $E_H$ be the exact collision count in just the first coordinate. Multiplicities and nonnegative weights are allowed.

For a paired sample write $U=X_B+X_C$ and choose one of the following rules:
$$
h=H_B+H_C+\kappa,\qquad h=H_BH_C,\qquad h=H_B/H_C.
$$
For the latter two rules assume both input labels are nonzero. Count pairs with $h$ integral and nonzero and for which
$$
3hS^2=4U-h^3
\quad\text{for some nonzero integer }S.
\tag{1}
$$
One can impose $h\mid U$, positivity, or endpoint membership as further restrictions. For any $Q$ at least a sufficiently large fixed multiple of $\log^3(2M)$, of polynomial height, and with $Q^2$ exceeding both horizontal label diameters, the count is
$$
\boxed{\quad
\ll \frac{bc\log(2Q)}{Q}
+Q^2\left(E_B+\frac{E_{H,B}\log^2(2M)}{Q^2}\right)^{1/2}
     \left(E_C+\frac{E_{H,C}\log^2(2M)}{Q^2}\right)^{1/2}.
\quad}
\tag{2}
$$

For example, if both groups describe three roots in $A$, $n=|A|$, with $b,c\le n^3$, horizontal label spans $O(n^2)$, and
$$
E_B,E_C\ll_\eta M^\eta n^3,\qquad E_{H,B},E_{H,C}\ll_\eta M^\eta n^5,
\tag{3}
$$
then $Q\asymp n\log^3(2M)$ gives $O_\eta(M^\eta n^5)$, by choosing smaller intermediate exponents. A span $O(M)$ suffices at $n\gtrsim\sqrt M$, or when $M/n^2=M^{o(1)}$ with subpower adjustments. Only differences of the labels enter this span assumption. For the additive rule $\kappa$ can be of order $M$ even if the variations of the two labels are much smaller.

An actual signed completion chord is unique per $(h,U)$, because $S=a+b>0$ is fixed by its square, and $a=(S+h)/2$, $b=(S-h)/2$. Thus this is an upper bound on the eight-root subcount, not just on a relaxed labeled energy.

## Proof: the two-dimensional operator

Let $\chi_p$ denote the quadratic character, zero at zero. Take primes $p\in[Q,2Q]$ with $p\equiv2\bmod 3$, excluding $p\le 5$. There are $\gg Q/\log Q$ such primes by the prime number theorem in a fixed progression. The prime kernel, on first coordinate $H$ and second $V$, is
$$
K_p(H,V)=\chi_p\bigl(3H(4V-H^3)\bigr).
$$
Use the group $\mathbb F_p\times\mathbb F_p$ (additive in both coordinates) for the first rule, and $\mathbb F_p^\times\times\mathbb F_p$ (multiplicative in the first coordinate, additive in the second) for the other two. In the latter case restrict samples to unit first coordinates when evaluating a prime term. Such terms are zero when a first coordinate is a nonunit. A ratio uses inversion of the column label; reflection, inversion, and translation are all permutations of the corresponding group.

All unnormalized group Fourier coefficients of $K_p$ have size $O(p)$. For a zero second-coordinate frequency this follows by summing the nonprincipal character of $4V-H^3$ over $V$, giving zero. For a nonzero frequency $v$, substitution in the $V$ sum gives a Gauss factor of absolute value $\sqrt p$ and leaves, up to constants of modulus one, a sum of one of the following types:
$$
\sum_H\chi_p(H)e_p(uH+vH^3/4),\qquad
\sum_{H\ne0}\chi_p(H)\psi(H)e_p(vH^3/4).
$$
Here $e_p(t)=\exp(2\pi i t/p)$ and $\psi$ is an arbitrary multiplicative character. For the first sum let $g(H)=uH+vH^3/4$. The identity $1+\chi_p(H)=\#\{t:t^2=H\}$ writes it as
$\sum_t e_p(g(t^2))-\sum_H e_p(g(H))$. The pure additive [Weil bound](https://doi.org/10.1073/pnas.34.5.204) applies with degrees six and three, respectively, giving $O(\sqrt p)$. For the second sum cubing permutes $\mathbb F_p^\times$, so the substitution $H^3=T$ transforms the multiplicative factor into another character of $T$; the result is an ordinary Gauss sum, including the trivial-character case. This works for every $v\ne0$ and every $\psi$.

For a true pair in (1), $3h(4U-h^3)=(3hS)^2$ is a nonzero positive integer square. In the ratio rule clear denominators by multiplying it by $H_C^4$, obtaining the nonzero integer $3H_B(4U H_C^3-H_B^3)$, again square. All these integers have polynomial height. The prime kernel on their samples therefore equals $1$ except for divisor-many primes, also excluding the primes dividing the nonzero first labels in the product or ratio rule. This holds pair by pair; no one global exclusion of all label prime factors is assumed. Every true pair is dominated by a constant times the square of the normalized sum of the prime kernels. Off the true set the square is nonnegative.

Expand this square. Diagonal prime terms give the first term in (2). For distinct primes $p,q$ the kernel is the CRT product of the two prime kernels on the product group; thus every complete Fourier multiplier is $O(pq)$. Convolution, followed by the relevant argument reflection or inversion, has $\ell^2$ operator norm $O(pq)$. If $\mathcal E_B(pq)$ denotes the collision count of actual residue vectors modulo $pq$ (unrestricted for the additive group, restricted to unit first coordinates for the other forms), the two-factor correlation is at most
$$
\ll pq\,\mathcal E_B(pq)^{1/2}\mathcal E_C(pq)^{1/2}.
$$
In particular the weights are the actual sums in residue buckets, not equidistributed approximations.

Because $pq$ exceeds both first-coordinate diameters, a collision of vectors modulo $pq$ requires exactly equal first labels. For unequal second coordinates and equal first labels, only $O((\log(2M)/\log Q)^2)$ distinct ordered prime pairs can divide the second-coordinate difference. Exact vector equalities contribute $E$, and the other pairs are a subcollection of those counted by $E_H$. Averaging over prime pairs gives $\ll E+E_H\log^2(2M)/Q^2$. Cauchy--Schwarz in the prime average now proves (2).

## Concrete vector labels and the divisibility condition

**Ordinary signed triple labels.** For fixed signs, let $w_i=\epsilon_i a_i$ for $a_i\in A$ and put $H=\sum_i w_i$, $X=\sum_i w_i^3$. Then $E_H\le n^5$ (fix any five roots in a putative equality, then solve linearly for the sixth). For each fixed $(H,X)$,
$$
H^3-X=3(w_1+w_2)(w_1+w_3)(w_2+w_3).
$$
When this product is nonzero, there are divisor-many ordered choices of the three pair sums, and they determine the signed entries. Their equality energy is at most the maximum multiplicity times $n^3$, or $O_\eta(M^\eta n^3)$. At zero product, at least one pair cancels; its roots have opposite sign and are equal in absolute value. The third signed root is $H$, with $X=H^3$. There are at most $2n$ possible such $H$, and each gives at most $3n$ tuples by choosing the cancelling pair and its common absolute value. Their total equality energy is $O(n^3)$. This proves (3) without imposing a distinctness condition. The same remains true if the first label is an injective bounded-span relabeling of that signed ordinary sum.

**Other auxiliary labels.** At any density, label the first two roots of a triple by an injective integer encoding in $[0,n^2-1]$ and let $X$ be the signed cubic sum of all three. Given the label and $X$, the third root is unique; $E=n^3$ and $E_H=n^4$. This gives a concrete nonlinear label family satisfying (3). It only bounds collisions for which a rule actually predicts $h$ using these labels; there is no exemption for fitting labels to already completed collisions.

**Squarefree completion lengths.** For squarefree $h$ with $(h,6)=1$, the exact enlarged square test already retains $h\mid U$. Indeed if $w^2=3h(4U-h^3)$, then $h\mid w$, hence $h\mid3(4U-h^3)$ and so $h\mid U$. Also $3\mid w$, giving the integer $S=w/(3h)$ up to sign. In the general shape no such conclusion is available from the square test: on a prime dividing $h$ to positive even order, the square condition need not enforce that prime divides $U$ at all. The estimate is still valid by nonnegative majorization, but this does not prove coupled cancellation with the divisibility indicator for arbitrary actual lengths.

## Why the same proof does not sum all actual lengths

If one instead applies the one-coordinate sieve per imposed length $h$, decomposition into the matched residue classes modulo that length is needed to retain $h\mid U$. Write $B_h(r)$ for the mass in the first collection with $X\equiv r\bmod h$ and $E_C(h,-r)$ for the exact $X$-equality count in the other matched bucket. One of the terms then summed over a candidate length set $\mathcal H$ is $\sum_{h,r}B_h(r)\sqrt{E_C(h,-r)}$. Averaging modular collision energies over lengths by the divisor bound and applying Cauchy--Schwarz gives at best from those inputs
$$
\sum_{h,r}B_h(r)\sqrt{E_C(h,-r)}
\ll_\eta
\left(|\mathcal H|\,E_X(B)+M^\eta b^2\right)^{1/2}
\left(|\mathcal H|\,E_X(C)\right)^{1/2}.
$$
Here $\sum_{h,r}E_C(h,-r)=|\mathcal H| E_X(C)$ and each distinct pair of scalar values can collide only when $h$ divides its difference. At $b=c=n^3$, $E_X(B),E_X(C)\ll M^\eta n^4$, and $|\mathcal H|\asymp M\asymp n^2$, this gives $n^{6+o(1)}$. Essentially singleton matched buckets also have no one-coordinate sieve saving. Formula (2) avoids this loss only by using the same two such vectors to predict the moving length without a free length sum. The general task does not yet provide such a predictor or a subpower family of them.

## A weaker bound without exact joint label information

There is also a fixed-power saving for separable predictors whose residue maps have controlled algebraic dimension, without (3). Suppose the two samples are formed from all triples of actual roots in $A$, and for all but the prime divisors of a nonzero polynomial-height integer each reduction
$$
(a_1,a_2,a_3)\longmapsto (H(a_1,a_2,a_3),X(a_1,a_2,a_3))\pmod p
$$
is well defined from input residues and has every fibre of size at most $C p$. There is no requirement on the diameter of $H$. Then the same count in (1) is
$$
                         O_\eta(M^\eta n^{23/4}).
\tag{4}
$$
This weaker bound can handle triple-polynomial labels without proving their sparse **integer** equality energy is near diagonal.

In the preceding sieve choose $Q\asymp\max(\sqrt n,\log^3(2M))$ and remove the stated bad primes. For $m=pq$, let $W_m=\sum_{r\bmod m}|A\cap(r+m\mathbb Z)|^2$. Its average over the distinct prime pairs is $O(n+n^2\log^2(2M)/Q^2)\ll_\eta M^\eta n$ by the same divisor argument. The fibre bound after CRT is $C^2m$. By Cauchy--Schwarz inside each vector residue fibre, the exact vector-residue energy of the weighted triple samples is at most $C^2 m W_m^3$: the sum of squared weights of all residue triples is $W_m^3$. This also bounds the unit-restricted energy in the product or ratio cases. The operator contributes another $m$, so the character term is $O(m^2 W_m^3)$. On pairs with $W_m\le n^{5/4}$ this is $O_\eta(M^\eta n^{23/4})$. On the others use the trivial $n^6$ term: by the mean bound their fraction is $O_\eta(M^\eta n^{-1/4})$. The diagonal prime terms cost at most $O_\eta(M^\eta n^{11/2})$. This proves (4).

For example let $H(a_1,a_2,a_3)=g(a_1,a_2)+\lambda a_3$ for a fixed integer polynomial $g$ of degree $d\ge2$ and nonzero integer $\lambda$, and let $X$ be their signed cube sum with all three coefficients nonzero. At a given first label, eliminate $a_3$ modulo good primes. The second equation is a nonzero polynomial in $(a_1,a_2)$ of degree $3d$: its top part is a nonzero multiple of the cube of the top part of $g$, and cannot cancel the degree-three contributions from the other two roots. A nonzero polynomial of degree $3d$ on $\mathbb F_p^2$ has at most $3dp$ zeros. This gives an example with actual nonlinear cross terms and no exact energy assumption, rather than assuming residue uniformity at a fixed modulus. Neither this example nor (4) supplies such a predictor for all real cubic coincidences.

For a fixed general integer cubic one can use the same exact-vector proof after the depressed-coordinate change $z=3\alpha a+\beta$. The normalized chord is
$U=P_0(z_1)-P_0(z_2)$ with $P_0(z)=z^3+C_1z$; the common affine constants cancel in the collision. Its exact square is
$$
          3h(4U-h^3-4C_1h)=(3hS)^2,\qquad
          h=z_1-z_2,\ S=z_1+z_2 .
$$
A prescribed $(h,U)$ has at most two lifts (or one if $S$ has prescribed sign). The exceptional $S=0$ with nonzero $h$ means each completed pair of original roots sums to the fixed integer $-2\beta/(3\alpha)$; there are $O_P(1)$ such pairs in positive roots, each forcing a fixed signed sum on the other six. These cost $O_{P,\eta}(M^\eta n^4)$ by the univariate sixth-moment/Cauchy bound. At a nonzero second dual frequency, the complete transform now has phase $b(H^3+4C_1H)/4$ in place of $bH^3/4$. The additive-$H$ estimate still uses the two pure Weil bounds. For multiplicative $H$ use the usual mixed Weil bound with a multiplicative character of $H$ and this nonconstant cubic additive phase, giving $O(\sqrt p)$ after the first Gauss factor. Clearing a denominator for the ratio rule multiplies the square by $H_C^4$ just as before. This changes neither the residue-energy proof nor the exponents.

The same proof gives a uniform cut when the additive predictor is followed by a fixed nonconstant polynomial: $h=\phi(H_B+H_C+\kappa)$. In the two-dimensional kernel replace $H$ by $\phi(H)$; after Gauss summation the complete $H$ sum is a multiplicative character of $\phi(H)$ twisted by a nonconstant polynomial additive phase of degree at most $3\deg\phi$ (plus the linear Fourier phase). Exclude primes at most $3\deg\phi$ and those dividing its nonzero leading coefficient. The [mixed Weil bound](https://arxiv.org/abs/2211.08452) then supplies $O_{\deg\phi}(\sqrt p)$ even if the multiplicative factor is a square, since the additive polynomial has degree less than $p$ and a pole of order not divisible by $p$. All other steps, including the weaker residue-fibre variant, remain unchanged.

For comparison, the ordinary-equal positive triple branch for a general cubic needs no square sieve. If two positive triples have the same sum of original roots and the same sum of $P$-values, they have the same ordinary and pure-cubic sums **in the depressed coordinates**. The three pair-sum factors then determine each triple up to divisor-many choices. If the product vanishes, a cancelling pair consists of positive original roots with the fixed sum $-2\beta/(3\alpha)$, leaving $O_P(1)$ choices before the last root is recovered from the prescribed depressed sum. This gives $O_{P,\eta}(M^\eta n^3)$ for the same-ordinary-sum stratum and agrees with the fixed cubic portion of [the upstream frozen triple collision formulation](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4c02b25ddd2846ebdae845bd95cf2fa867ce75cf/lean/Conjectures/Cuts/Cut0d04abafa970c9aedb8360e3.lean). No claim is made for unequal ordinary sums or degree four and above.
