# Weighted horizontal cuts and adaptive affine defect lines

Let $A_0\subset[1,M]\cap\mathbb Z$, $n=|A_0|$, and $P(X)=aX^3+bX^2+cX+d_0$ be a fixed integral cubic ($a\ne0$). The eight-endpoint equation is
$$
 \sum_{i=1}^4 (P(x_i)-P(y_i))=0,\qquad x_i,y_i\in A_0.
$$
Write $h_i=x_i-y_i$. Thus any comparison of four chord values can be put in this orientation by reversing the relevant chords. The additional relations below are independent of the pure-cubic collision identity.

## 1. An elementary weighted cut

For any integer coefficients $c_i,\kappa$, with $\max_i |c_i|\le M^C$ for fixed $C$, the additional equation
$$
 \sum_{i=1}^4 c_i h_i=\kappa
$$
costs at most $O_{P,C,\eta}(M^\eta n^5)$ provided that three selected coefficients have the pattern $(\lambda,\lambda,\mu)$, $\mu\ne0$. In particular this includes two distinct nonzero slopes with multiplicities $2+2$, and three slopes when one repeats and a third coefficient can be chosen nonzero. There is no assumption of equal chord lengths, of small offsets or of nonzero gaps. The cut coefficients are specified before counting. An $M^{o(1)}$-size union is harmless by rescaling $\eta$.

**Typed triple lemma.** A triple $x,y,z\in[1,M]\cap\mathbb Z$ with prescribed
$\lambda(x+y)+\mu z=L_0$ and $P(x)+P(y)+P(z)=V_0$, $\mu\ne0$, has $O_{P,C,\eta}(M^\eta)$ representations for $|\lambda|,|\mu|\le M^C$. Work in shifted variables $X=3ax+b$, $Y=3ay+b$, $Z=3az+b$. Then $27a^2P(x)=X^3+kX+j$, with $k=9ac-3b^2$, $j=2b^3-9abc+27a^2d_0$. The prescribed values become $\lambda(X+Y)+\mu Z=L$ and $\sum_{W\in\{X,Y,Z\}}(W^3+kW)=V$, summing with multiplicities. Set $S=X+Y$, $U=X-Y$. The case $S=0$ fixes the original positive pair sum at $-2b/(3a)$, so only $O_P(1)$ pairs are possible, and $Z$ is fixed. Otherwise,
$$
 4\mu^3 V
 =\mu^3(S^3+3SU^2+4kS)+4(L-\lambda S)^3+4\mu^2k(L-\lambda S).
$$
Consequently $S\mid 4(\mu^3V-L^3-\mu^2 kL)$. If the latter integer is nonzero, divisors fix $S$, then $Z$ and $U^2$. Every relevant integer is bounded by a fixed power of $M$: the imposed values can be assumed attained.

If this integer vanishes and $\lambda=\mu$, the linear terms cancel, giving $(X+Y+Z)^3=X^3+Y^3+Z^3$. By the triple identity a pair of shifted variables has sum zero. Its original positive pair sum is fixed at $-2b/(3a)$; the remaining variable is determined. If $\lambda\ne\mu$, divide the expanded identity by $S$ to obtain
$$
 3\mu^3U^2=B_2S^2+B_1S+B_0,\qquad
 B_2=4\lambda^3-\mu^3,\quad B_1=-12L\lambda^2,\quad
 B_0=12L^2\lambda+4\mu^2 k(\lambda-\mu).
$$
$B_2\ne0$, since $4$ is not a rational cube and $\mu\ne0$. Completing the square gives
$$
 (2B_2S+B_1)^2-12B_2\mu^3 U^2=\Delta,\qquad \Delta=B_1^2-4B_2B_0 .
$$
For $\Delta\ne0$, apply the [uniform quadratic norm estimate](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform). Its divisor-type bound is uniform in all these polynomially bounded coefficients, with the extra unit count logarithmic in $M$.

For $\Delta=0$, the coefficient $12B_2\mu^3$ is not a rational square. Indeed if it were a square then $w^2=(4r^3-1)/3$ for rational $w$, where $r=\lambda/\mu\ne1$ (divide the putative square by $(6\mu^3)^2$). The case $r=0$ is impossible by sign. The two rationals $(1+w)/2$ and $(1-w)/2$ have sum $1$ and their cubes sum to $r^3$. Clearing denominators in this equality and applying Fermat's last theorem for exponent 3 shows one is zero, so $r=1$, a contradiction. Thus the zero-norm equation forces $2B_2S+B_1=U=0$, at most one solution. This finishes the triple lemma.

For the eight-endpoint claim, choose all four $x_i$ and the single $y_i$ outside the selected triple. The remaining $y_i$ obey the typed triple lemma. This is an $n^5$ choice followed by a divisor-size fiber, not a pointwise assertion about a four-endpoint fiber.

## 2. Arbitrary nonzero weights: a Lai–Wu benchmark for pure cubes

For $P(x)=x^3$, every specified integer cut $\sum_i c_i h_i=\kappa$ with **all** $c_i\ne0$, including four different weights, has the bound
$$
 O_\eta(M^{1/2-1/47500+\eta} n^4).
$$
In fact write $S(\alpha,\beta)=\sum_{a\in A_0} e(\alpha a^3+\beta a)$, where $e(s)=\exp(2\pi i s)$. The count is the $\kappa$-th Fourier coefficient in $\beta$ of $\int_0^1\prod_{i=1}^4|S(\alpha,c_i\beta)|^2\,d\alpha$. Drop the unit-modulus factor and apply Hölder on the probability torus, with four exponents $4$. For each $c_i\ne0$, the map $\beta\mapsto c_i\beta\pmod1$ preserves normalized Haar measure, so each factor is $(\int_{\mathbb T^2}|S|^8)^{1/4}$. Apply [Lai–Wu, Theorem 1.1](https://arxiv.org/html/2611.32210v1) at indicator weights. The constants do not depend on the four nonzero weights. In particular, the target follows when $n\ge M^{1/2-1/47500}$. For a band of $J$ integer offsets it gives the target if $J\,M^{1/2-1/47500}\le n$. It does not assert a sparse bound, handle a zero weight by the same argument, or control a family of cuts chosen separately for each configuration.

## 3. Adaptive translated lines on a fixed nonzero four-point level

Set $\ell_P(z)=P(x)+P(y)-P(z_1)-P(z_2)$, $h=x+y-z_1-z_2$, $q=x^2+y^2-z_1^2-z_2^2$. For **every** real affine line $\mathcal L$ in the $(h,q)$ plane and every nonzero $\ell_P$,
$$
 \#\{(x,y,z_1,z_2)\in A_0^4:\ell_P(z)=\ell_P,\ (h,q)\in\mathcal L\}
 \ll_{P,\eta} M^\eta n .
$$
In particular, once the first four-endpoint block is known, one may choose a completely arbitrary translated line for the partner; the corresponding eight-endpoint contribution is $O_{P,\eta}(M^\eta n^5)$. This improves the quantifiers of the [nonadaptive line bound](quadratic-projection-lines.md) at the cost of one power of $n$ per line.

**Proof.** Shift and scale all four endpoints by $X=3ax+b$ as above, and use lowercase $x,y,z,d$ for these transformed integers in this proof. The transformed defects are an invertible linear change of the original $(h,q)$, and the new level is $t=27a^2\ell_P$. Thus
$$
 x^3+y^3-z^3-d^3+k(x+y-z-d)=t\ne0.
$$
A cross-side coincidence cancels two variables, leaving a free common endpoint and a fixed nonzero difference of two $P$-values. The difference of the original remaining roots divides that value difference, and fixing that nonzero root difference leaves a genuinely quadratic equation. Thus cross coincidences cost $O_{P,\eta}(M^\eta n)$; henceforth remove them.

If the line's attainable points all have one $h$ (including a vertical line), fix one negative endpoint $d$. The signed triple has $H=x+y-z=h+d$ and prescribed cubic sum $V=x^3+y^3-z^3=t-kh+d^3$. Use $H^3-V=3(x+y)(x-z)(y-z)$ and divisor counting if nonzero. Otherwise $x+y=0$ by the cross-side exclusion, fixing a positive original pair sum at a constant, and then $z$ is fixed. This yields $O_{P,\eta}(M^\eta)$ choices per $d$.

In all other cases the relation is $q+\alpha h=\beta$ with rational $\alpha,\beta$; two attainable distinct horizontal coordinates allow a common denominator $r\ge1$ and numerators of polynomial size in $M$, uniformly in the line. Fix $d$. Put
$$
 H=x+y-z,\quad u=H-d,\quad Q'=x^2+y^2-z^2,\quad
 B=d^2+\alpha d+\beta,\quad W=B+\alpha^2+k,\quad U=t+(\alpha-d)\beta .
$$
The projection gives $Q'=B-\alpha H$. The identity $2(x^3+y^3-z^3)=-H^3+3HQ'+3z(Q'-H^2)$, with the prescribed level, reduces to
$$
 F(u)=\beta-(2d+\alpha)u-u^2=Q'-H^2=-2(x-z)(y-z),\qquad
 2(U-Wu)=(3z+H+2\alpha)F(u).
$$
Here $F(u)\ne0$. Write hats for $\widehat F=rF,\ \widehat W=r^2W,\ \widehat U=r^2U$, all integral. The displayed identity gives $\widehat F(u)\mid 2(\widehat U-\widehat W u)$, and hence
$$
 \widehat F(u)\mid 4r^5\mathcal D(d),\qquad
 \mathcal D(d)=\beta W^2-(2d+\alpha)WU-U^2.
$$
Indeed multiply $\widehat F(u)=r\beta-r(2d+\alpha)u-ru^2$ by $4\widehat W^2$ and substitute $2\widehat W u\equiv 2\widehat U \pmod{\widehat F(u)}$ in its linear terms and square the congruence for the quadratic term. The resulting constant is $4r^5\mathcal D(d)$.

The coefficient of $d^4$ in $\mathcal D$ is $3\beta$; if $\beta=0$, the coefficient of $d^3$ is $-2t\ne0$. Thus there are at most four exceptional $d$ with $\mathcal D(d)=0$. For any other $d$, the fixed integer on the right has polynomial size and is nonzero. Each signed divisor determines at most two $u$ by the quadratic $\widehat F(u)$. Then the displayed formula determines $z$ since $F(u)\ne0$, and $H,Q'$ determine $x+y,x^2+y^2$, hence $x,y$ up to interchange. This costs $O_{P,\eta}(M^\eta)$ for each nonexceptional $d$.

For each of the at most four exceptional $d$, fix also $x\in A_0$ (in original coordinates). This leaves a fixed difference $P(y)-P(z)$. For a nonzero difference, the same divisor argument as for cross coincidences gives $O_{P,\eta}(M^\eta)$ choices. If the difference is zero, the disjoint-side condition $y\ne z$ still applies, and there are $O_P(1)$ such pairs: the cubic is injective on a sufficiently large positive tail, and a fixed tail exception has at most three preimages. Thus exceptional $d$'s cost $O_{P,\eta}(M^\eta n)$ in total. At level zero the **mixed eight-point** contribution without any extra cut is already $O_{P,\eta}(M^\eta n^4)$ by the [two-sum bound](quadratic-projection-lines.md#strengthening-every-real-affine-line-and-every-fixed-integral-cubic); hence adaptive cuts need no exception at the level of the mixed total.

The adaptive bound is for one line per initial block (or a subpower-size union). It says nothing about how many lines are needed to cover the unrestricted fibers at fixed $\ell_P$.

## 4. Adaptive algebraic curves of any fixed degree

The preceding adaptive result is not specific to straight lines. For every fixed integer $D\ge1$, every nonzero real polynomial $C(h,q)$ of total degree at most $D$, and every fixed $\ell_P\ne0$, the number of blocks on $C(h,q)=0$ is
\[
          O_{P,D,\eta}(M^\eta n).
\]
Thus a partner cut can be any one real algebraic curve of bounded degree, chosen separately for each first block, at mixed eight-point cost $O_{P,D,\eta}(M^\eta n^5)$. For example, one can substitute the exact identity expressing the resultant through $(h,q,\ell_P)$ and use a fixed-degree relation between that resultant and the ordinary or square defect, as long as the resulting polynomial is not identically zero. The bound also holds for a subpower-size union, not for an unrestricted family.

**Reduction of coefficients.** Transform coordinates as in Section 3; this preserves the degree bound. Remove the cost of cross coincidences in the same way. All attained integer pairs in the remaining cut have $|h|,|q|\le M^{O_P(1)}$ for $M\ge2$. Form rows by evaluating every monomial of degree at most $D$ at these pairs. The real coefficient vector of $C$ is in the kernel, so the row matrix has rank smaller than the fixed number of monomials. Selecting a basis of the rows and solving by minors gives a nonzero integer vector in the kernel with all entries of size $M^{O_{P,D}(1)}$. Replace $C$ by this possibly larger integer cut.

In transformed coordinates put
\[
        \mathcal U(h,q)=h^4+3q^2+4kh^2-4th .
\]
By the four-point cubic identity this is twelve times the cross resultant, which is nonzero on the remaining blocks. The polynomial $\mathcal U$ is absolutely irreducible: as a quadratic in $q$ it could factor over $\mathbb C(h)$ only if a nonzero constant multiple of $h^4+4kh^2-4th$ were a square there, but this polynomial has a simple root at $h=0$ because $t\ne0$. Remove all factors $\mathcal U$ from $C$ without losing any remaining admissible points. Division by $\mathcal U$ as a polynomial in $q$ has leading coefficient $3$; bounded-degree long division and clearing denominators preserve the coefficient-size bound. If $C$ is now a nonzero constant there are no remaining points.

**Divisibility after fixing an endpoint.** Fix the negative endpoint $d$. Let $w=q-h^2-2dh=-2(x-z)(y-z)\ne0$, $H=h+d$, and set
\[
 G_d(h)=t-(k+3d^2)h-3dh^2-h^3,\qquad
 C_d(h)=C(h,h^2+2dh).
\]
The cubic identity for $x,y,z$ in Section 3 also reads $2(x^3+y^3-z^3)=2H^3+3(H+z)w$. It follows that $2G_d(h)=3(H+z)w$, so $w\mid 2G_d(h)$. Since $C(h,q)=0$ and $q=h^2+2dh+w$, we also have $w\mid C_d(h)$.

There are at most $O_D(1)$ exceptional $d$. First, if $C_d$ is nonzero and the two polynomials $C_d,2G_d$ have a common complex root $h$, then $G_d(0)=t$ shows $h\ne0$. At the common root put $q_0=h^2+2dh$. The identity $4hG_d(h)=-\mathcal U(h,q_0)$ shows that $(h,q_0)$ is a common point of $C$ and $\mathcal U$. They have no common component, so Bézout gives at most $4D$ such points, each fixing $d=(q_0-h^2)/(2h)$. Second, if $C(h,h^2+2dh+w_0)$ is identically zero as a polynomial in $h$ for some $w_0$, then the whole parabola $q=h^2+2dh+w_0$ is a factor of $C$. There are at most $D$ such parabolas and hence at most $D$ such values of $d$. This second exception includes $C_d\equiv0$ (take $w_0=0$).

For a nonexceptional $d$, the integer resultant of $C_d$ and $2G_d$ is nonzero and $M^{O_{P,D}(1)}$. By the resultant Bézout identity it is divisible by every such $w$. Thus there are $O_{P,D,\eta}(M^\eta)$ options for $w$. For each, $C(h,h^2+2dh+w)=0$ is a nonzero univariate equation of degree at most $2D$, fixing finitely many $h$. Next $2G_d(h)=3(H+z)w$ fixes $z$, and $H$ and $q$ fix $x+y$ and $x^2+y^2$, hence at most two ordered $(x,y)$. For each exceptional $d$, choose $x$ and solve the same two-point difference equation as in Section 3, costing $O_{P,\eta}(M^\eta n)$ for that $d$ (the zero difference is harmless under cross-distinctness). Summing over the $n$ choices of $d$ proves the theorem. As before, for the mixed count the zero cubic level is bounded separately without a cut.
