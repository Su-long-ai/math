# Quadratic projections: a four-endpoint defect line costs $n^4$

This is a mixed eight-point estimate, **not** a pointwise bound for a nonzero $(h,\ell)$-fiber. Set $A\subseteq[1,M]\cap\mathbb Z$, $n=|A|$. For a block $z=(a,b;c,d)$ use the ordinary, square and cubic defects $h,q,\ell$ throughout. For a function $w$ put $\Delta w=w(a)+w(b)-w(c)-w(d)$.

**Theorem.** Fix $C>0$. Let $w(x)=r x^2+s x$ be integer-valued with integer coefficients, $0<|r|\le M^C$, and suppose $w$ is injective on $A$ (in particular $r>0,\ s\ge0$ works). For *every* integer $k$,
\[
 \#\{(z,z')\in A^4\times A^4:\ell(z)=\ell(z'),\ r q(z)+s h(z)=k\}
 \ll_{C,\eta} M^\eta n^4.
\]
No restriction is placed on the partner. Thus the union of at most $n$ prescribed such lines, with slopes and intercepts permitted to differ between lines, costs $O_{C,\eta}(M^\eta n^5)$. The collection must not be chosen separately for each $\ell$ in this conclusion. Each $\ell$ occurs inside the same Fourier coefficient.

**Step 1: zero projection has divisor-size nonzero level fibers.** Let $S=a+b$, $T=c+d$ and $U=a-b$. Direct expansion gives
\[
 4\ell=h^3+3h(U^2-T^2)+6qT.
\]
If $rq+sh=0$ and $\ell\ne0$, then $h\ne0$ (otherwise $h=q=0$, so the two pairs agree as multisets). Multiplying the identity by $r$ yields $h\mid 4r\ell$. There are $O_{C,\eta}(M^\eta)$ candidate $h$, each determining $q$. The resultant $12R=h^4+3q^2-4h\ell$ is now fixed. It cannot vanish: a shared cross-side endpoint and $\Delta w=0$ would imply equality of the other two via injectivity, forcing $\ell=0$. [The shape theorem](fixed-resultant-shapes.md) now gives divisor-many blocks, after rescaling intermediate epsilons. In particular no assumed nonzero $(h,\ell)$-fiber bound was used.

**Step 2: positivity transfers the eight-point estimate to any intercept.** Write
\[
 F(\alpha,\beta)=\sum_{a\in A}e(\alpha a^3+\beta w(a)),\qquad E(\alpha)=F(\alpha,0).
\]
By orthogonality the count for $k$ is the $k$th Fourier coefficient in $\beta$ of $\int |F(\alpha,\beta)|^4|E(\alpha)|^4\,d\alpha$. This nonnegative integrand bounds the absolute value by the count for $k=0$. If $c_\ell$ is the unrestricted block count and $b_\ell$ the count with $\Delta w=0$, the latter coefficient is $\sum_\ell b_\ell c_\ell$. Nonzero $\ell$ cost $M^\eta n^4$ by Step 1 and $\sum c_\ell=n^4$. At zero level $b_0\le c_0\ll_\eta M^\eta n^2$: a nonzero difference of two cubes has $O_\eta(M^\eta)$ ordered representations by the divisor factorization, and zero differences contribute $n^2$. Thus $b_0c_0\ll_\eta M^\eta n^4$ after rescaling. ∎

The positivity step is the mixed-moment foliation used for the ordinary-defect projection by [Hughes–Wooley, §4](https://arxiv.org/abs/1911.12262). The contribution here is a family of *quadratic* projections and its zero-projection divisor argument. For example, regardless of how large $|q|$ can be, the collisions with $q$ in any fixed set of $n$ integers are controlled. A generic expanding $A$ need not place all collisions on $O(n)$ such lines.

## Strengthening: *every real affine line*, and every fixed integral cubic

One can in fact omit injectivity and slope restrictions, and replace the cube by any fixed $P(x)=Ax^3+Bx^2+Cx+D$, $A\ne0$. With $h,q$ still the ordinary and square defects, let $c_\lambda$ count all blocks with $P$-defect $\lambda$. For **any real affine line** $\mathcal L$ in the $(h,q)$ plane,
\[
 \sum_{z\in A_0^4:(h(z),q(z))\in\mathcal L} c_{\lambda(z)}
 \ll_{P,\eta} M^\eta n^4 ,
\]
where $A_0\subseteq[1,M]$ is the positive-integer input set, to distinguish it from the leading coefficient $A$. Thus at most $n$ arbitrary preselected lines still cost only the desired $M^\eta n^5$.

**Auxiliary two-sum bound.** Uniformly for every level actually attained by $P(c)+P(d)$, the number of positive pairs $1\le c,d\le M$ giving it is $O_{P,\eta}(M^\eta)$. Indeed set $U=3Ac+B$, $V=3Ad+B$, $K=9AC-3B^2$, $J=2B^3-9ABC+27A^2D$. At level $m$,
\[
 27A^2m-2J=(U+V)(U^2-UV+V^2+K).
\]
If the left side is nonzero, choose its signed divisor $U+V$ and solve a quadratic for $U$. If it is zero, either $c+d=-2B/(3A)$, which costs only $O_P(1)$ on the **positive** domain, or the positive definite form $U^2-UV+V^2=-K$ has only $O_P(1)$ points. In particular $c_\lambda\ll_{P,\eta}M^\eta n^2$ at *every* level, by fixing $a,b$.

**Nonvertical case.** Write the line as $rq+sh=k$ with integral coefficients. If it contains at least two attainable integer pairs with different $h$, the primitive normal can be chosen with $0<|r|\le4M$, because $r$ divides their difference in $h$; then $k$ is integral. A line containing at most one attainable pair can be bounded by a horizontal line through that pair. For the zero projection, note that $\lambda=A\ell+Bq+Ch$. The identity in Step 1 yields $h\mid4r\lambda$ when $rq+sh=0$ and $\lambda\ne0$; here $h=0$ would force $q=0$ and $\lambda=0$. Thus $h,q,\lambda$ determine $\ell$ and the nonzero-resultant part is divisor-bounded by the shape theorem even with no injectivity.

It remains to estimate the **mixed zero-projection coefficient** from $R=0$, $\lambda\ne0$. Cancel the shared endpoint, so $w(b)=w(d)$ and $P(b)-P(d)=\lambda\ne0$ after a slot permutation. Consequently $b+d=-s/r=:t$. Unless this is integral there are no such blocks. The possible values of $\lambda=P(b)-P(t-b)$ form a set of size at most $n$. For each $\lambda$ this cubic in $b$ has leading coefficient $2A\ne0$, hence at most three roots. Allowing the free shared endpoint gives $O(n)$ such blocks per level. Their total **mixed** contribution is therefore $O(n)\cdot O(n)\cdot\sup_\lambda c_\lambda\ll_{P,\eta}M^\eta n^4$. The zero level itself is bounded by $c_0^2$ using the auxiliary lemma. Fourier positivity from Step 2 transfers to any intercept, with $a^3$ replaced by $P(a)$.

**Vertical case.** Use the projection $w(x)=x$. At zero intercept put $S=a+b=c+d$. Then $\lambda=(3AS+2B)(cd-ab)$. For $\lambda\ne0$ the nonzero first factor is a signed divisor of $\lambda$ and fixes $S$; moreover $(a-c)(a-d)=cd-ab\ne0$. Choosing these two signed factors of the prescribed product fixes $a$ from $2a=S+(a-c)+(a-d)$ and then fixes the whole block. This proves the same zero-projection estimate and completes the argument by positivity. The derivation uses the mixed coefficient, not an assertion that arbitrary nonzero local $(h,\lambda)$ fibers are small.

**Meaning of this strengthening.** Any excess over $M^\eta n^5$ must require substantially more than $n$ lines to carry it in this weighted two-dimensional defect distribution. No result stated here bounds the total number of such lines needed for an arbitrary $A_0$.

## Adaptive *homogeneous* directions on a fixed level

The zero-intercept argument admits stronger quantifiers on the nondegenerate class. In fact for any nonzero $P$-level $\lambda$,
\[
      \gcd(|h|,|q|)\mid 2\lambda.
\]
To see this, put $S=a+b,T=c+d,B_1=a^2+b^2$. The identity $2(a^3+b^3)=3B_1 S-S^3$ gives
\[
 2\ell=h(3B_1-S^2-ST-T^2)+3Tq .
\]
Apply this to $\lambda=A\ell+Bq+Ch$. On $R\ne0$, $(h,q)\ne(0,0)$. For any specified oriented primitive lattice direction $(u,v)$, the possible positive scales in $(h,q)=g(u,v)$ are divisors of $2|\lambda|$. Each resulting $(h,q,\lambda)$ fixes $\ell,R$ and has divisor-size multiplicity. Therefore cuts using $O(n)$ *homogeneous* directions for the partner, even chosen separately for each level or first block, have mixed cost $O_{P,\eta}(M^\eta n^5)$. No analogous adaptive conclusion was proved for arbitrary *translated* lines. This does not yet bound the total number of primitive directions that actually occur at a nonzero level.
