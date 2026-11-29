# Pure cubes on one progression, clusters, and typical affine images

**Scope.** Counts unrestricted ordered collisions of four positive integer cubes against four cubes; repeated endpoints are allowed. The results are unconditional sufficient conditions for the cardinality exponent in this problem, not a proof for arbitrary sets or for general polynomial phases.

## One progression

Let $A=\{r+db:b\in B\}\subset[1,M]$, where $B\subset\{0,\ldots,L\}$, $r,d\ge1$ and $(r,d)=1$. Write $n=|B|\ge1$; one may take $0\in B$, $L=\max B$. A common factor of $r,d$ can first be divided out, since this scales every cube by the same constant. For each ordered octuple in indices $b,c\in B^4$, put
$$
S_j=\sum_{i=1}^4(b_i^j-c_i^j).
$$
A collision occurs exactly when
$$
3r^2S_1+3rd S_2+d^2S_3=0. \tag{1}
$$

Set
$$
J_1=1+\min\!\left(\frac Ld,\frac{L^2}r+\frac{dL^3}{r^2}\right),\qquad
J_2=1+\min\!\left(\frac{L^2}d,\frac{L^3}r\right).
$$
Then for any $\eta>0$,
$$
T(A)\ll_\eta M^\eta J_1\min(n^5,J_2n^4). \tag{2}
$$
In the position-localized case $dL\le r$, the second argument in the minimum defining $J_1$ may be replaced by $L^2/r$, up to an absolute constant. For $dL>r$ do not use that simplification: the $L/d$ bound still holds without qualification.

**Proof of the number of defect values.** We have $|S_j|\le4L^j$. By (1), $d\mid3S_1$, so $S_1$ runs over one residue class modulo $d/(d,3)$; its absolute value is at most both $4L$ and $4dL^2/r+(4/3)d^2L^3/r^2$. This gives $O(J_1)$ values. For a feasible fixed $S_1$, divide (1) by $d$ to get the congruence
$$
3rS_2\equiv-3r^2S_1/d\pmod d.
$$
Its solutions form one class modulo $d/(d,3)$. They also satisfy
$|S_2+(r/d)S_1|\le 4dL^3/(3r)$, in addition to $|S_2|\le4L^2$. This yields $O(J_2)$ choices for $S_2$, uniformly in $S_1$. Equation (1) then fixes $S_3$.

**First bound per fixed $S_1$ (elementary).** Fix the four positive endpoints on the left and one on the right. The remaining triple has a prescribed sum $s$, since the physical linear defect is $dS_1$, and a prescribed sum of cubes $v$. The factorization $s^3-v=3(x+y)(y+z)(z+x)$ has positive factors and $O(M^3)$ left-hand side. There are $O_\eta(M^\eta)$ ordered factorizations and each determines at most one triple. This gives $O_\eta(M^\eta n^5)$ per $S_1$.

**Sharper bound per specified triple of defects.** On the probability torus $\mathbb T^3$, set $F(\alpha)=\sum_{b\in B} e(\alpha_1b+\alpha_2b^2+\alpha_3b^3)$, with $e(t)=\exp(2\pi i t)$. For any specified defect vector the count is a Fourier coefficient of $|F|^8$, bounded by $\int|F|^8$. The weighted moment-curve restriction estimate gives $\int|F|^8\ll_\eta (1+L)^\eta n^4$. Specifically, take $n_{\rm dim}=3$, $p=8<12$, $t_i=i/N$ and indicator coefficients in [Bourgain, Demeter and Guth, *Annals of Mathematics* 184 (2016), Theorem 4.1](https://annals.math.princeton.edu/wp-content/uploads/annals-v184-n2-p07-p.pdf). Periodicity after anisotropic rescaling gives the torus bound (one can let the ball radius tend to infinity); reassign the arbitrarily small exponent after taking the eighth power. Translating the index interval from $[0,L]$ to $[1,L+1]$ preserves the zero-defect count by the binomial formula. The case $L=0$ is immediate. Taking the smaller of the two per-$S_1$ bounds proves (2).

## What (2) closes

* $L\ll d$ suffices for the original $M^\eta n^5$ bound, independent of both density and additive doubling. If $dL\le r$, then $L\ll\sqrt r$ suffices as well, even when the physical diameter $dL$ is much greater than $\sqrt r$.
* If $L^2\ll d$, both $J_1,J_2=O(1)$, yielding $M^\eta n^4$. The same follows under $dL\le r$ and $L\ll r^{1/3}$. These conclusions need only boundedly many defect values, not the assertion that every nonzero defect is impossible.
* More generally, if $J_1J_2\ll n$ then the desired $n^5$ exponent holds even if $J_1$ is not bounded.
* If $A$ splits into $K$ disjoint pieces to which the $M^\eta |A_j|^5$ bound applies uniformly, then Minkowski on the original one-dimensional Fourier sums and Hölder give $T(A)\ll_\eta M^\eta (\sum_j|A_j|^{5/8})^8\le C_\eta M^\eta K^3|A|^5$. Thus a subpower number of such clusters is harmless after rescaling $\eta$; a polynomial number is not automatically harmless.

## Average over affine placement of an arbitrary index set

There is also a separate bound with no short-progression hypothesis. Fix any $B\subset[0,L]\cap\mathbb Z$. Take a finite collection $\Lambda$ of **distinct ratios** $\lambda=r/d$, $d>0$, and let $T_\lambda$ count octuples satisfying (1) for that ratio. Write $V(B)$ for the zero-defect count for all three index moments. Then
$$
\sum_{\lambda\in\Lambda}(T_\lambda-V(B))\le 2 n^8,\qquad
V(B)\ll_\eta (1+L)^\eta n^4.\tag{3}
$$
Indeed each octuple outside $V(B)$ is counted only at the roots of the nonzero polynomial $3S_1\lambda^2+3S_2\lambda+S_3$, which has at most two roots. All octuples in $V(B)$ occur at every ratio. In particular, the number of ratios (over *all* rationals) with excess $T_\lambda-V(B)>U n^5$ is at most $2n^3/U$, and any family with $\gg n^3$ distinct ratios has the target bound on average. If only the exponent $n^5$ is wanted here, no decoupling is needed: fixing one side and one entry on the other leaves a triple determined up to permutation by its first three power sums (Newton's identities), so $V(B)\le6n^5$.

Neither average affine placement nor a cluster cover bounds an exceptional individual set without additional information.

For a nonvacuous instance, take $r=Q^2+1,d=L=Q$, and $B=\{j^2:0\le j\le\lfloor\sqrt Q\rfloor\}$ for large integers $Q$. Then $M=2Q^2+1$, the diameter is comparable to $M$, and $n\asymp M^{1/4}$. Nonzero differences of two squares have divisor-size multiplicity, giving $|2A-2A|\ge |A-A|\gg_\eta n^2M^{-\eta}$. For each fixed $0<\varepsilon<1/2$ the middle-density and large-expansion conditions both hold for large $Q$, while (2) gives the requested $M^\eta n^5$. This is a statement about the set and the collision bound, not a claim of existence of a specific long-chord collision.
