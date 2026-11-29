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
