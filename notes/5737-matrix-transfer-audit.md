# Audit of #5737: the fourth matrix kernel and its exact transfer loss

This note verifies the matrix-to-rectangle bound in [public Discussion #5737](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/5737), and improves its degenerate term. It treats the pure cube; it does not certify the discussion's separately stated square-sieve estimate for short chords. Write $N=|A|$, $r(v)=\#\{(a,b)\in A^2:a\ne b,\ a^3-b^3=v\}$ (so $r(0)=0$), $V=\operatorname{supp}(r)$, and $L\ge\max(1,\|r\|_\infty)$. The factorization of a nonzero difference of cubes gives $L\ll_\eta M^\eta$ for a suitable choice of $L$.

## 1. The convolution and the fourth matrix kernel

For each integer $t$ let $W_t(x,y)=\mathbf1_{x\ne y}r(t-x^3+y^3)$ on $A\times A$, and $S_t=\sum_{x,y}W_t(x,y)$. Then $S=r*r$ and $\sum_t S_t=(N^2-N)^2\le N^4$. The eighth moment of the pure cubic is
\[
 E_4=\sum_t\big(S_t+2Nr(t)+N^2\mathbf1_{t=0}\big)^2
 \ll \sum_t S_t^2+LN^4.
\]
Indeed the full chord representation function is $r+N\mathbf1_{0}$, and the squared norm of the additional convolution terms is $4N^2\sum_t r(t)^2+N^4\ll LN^4$.

Let $F_t=\operatorname{tr}[(W_tW_t^{\mathsf T})^2]$. With $\mathbf1$ the vector of ones, $S_t=\langle\mathbf1,W_t\mathbf1\rangle\le N\|W_t\|_{\rm op}$ and $\|W_t\|_{\rm op}^4\le F_t$. Thus
\[
 \sum_t S_t^2\le (\sum_t S_t)^{2/3}(\sum_t S_t^4)^{1/3}
 \le N^4(\sum_t F_t)^{1/3}.
\]
The exponents are exactly those for interpolating the first and fourth moments to the second moment.

## 2. Expansion, including degeneracies

Expand
\[
 F_t=\sum_{x,x',y,y'\in A}
 W_t(x,y)W_t(x',y)W_t(x,y')W_t(x',y').
\]
The **proper rectangles** here mean $x\ne x'$ and $y\ne y'$. In any proper rectangle with nonzero weight, the four off-diagonal indicators also forbid every cross-side coincidence, so its four graph roots are distinct. For such a rectangle put $z=t-x^3+y^3$, $h=x'^3-x^3$, $k=y'^3-y^3$. The four matrix arguments are precisely $z,z-h,z+k,z-h+k$; also $h,k\in V$. For each allowed triple $(z,h,k)$ the pair differences $h,k$ give at most $r(h)r(k)$ choices of $(x',x)$ and $(y',y)$. Then $t=z+x^3-y^3$ is determined. The indicators at the four corners can only decrease the weighted count. Consequently the sum of the proper-rectangle terms is at most
\[
 \sum_{\substack{z,h,k\ z,h,k,z-h,z+k,z-h+k\in V}}
 r(h)r(k)r(z)r(z-h)r(z+k)r(z-h+k)
 \le L^6\mathcal Q(V).
\]
This weighted inequality is an upper bound, not equality after the off-diagonal indicators have been dropped. In particular, $\mathcal Q$ counts triples of **values**, not six pairs of endpoints.

For $x=x'$ the summand, after dropping indicators, is $r(z)^2r(z+k)^2\le L^3r(z)$; for each triple $(x,y,y')$, summing $t$ costs at most $L^3(N^2-N)$. The $y=y'$ case is symmetric, and counting their intersection twice is harmless. Thus $\sum_t F_t\le L^6\mathcal Q(V)+2L^3N^5$ and
\[
      E_4\ll L^2N^4\mathcal Q(V)^{1/3}+L N^{17/3}.
\]
This proves the stated transfer. If $\mathcal Q(V)\ll_\eta M^\eta N^{6-\rho}$, it yields $E_4\ll_\eta M^\eta N^{6-\min(\rho,1)/3}$ after rescaling the subpower factors as usual.

## 3. Improvement: remove the degenerate terms before interpolating

For a single $t$ normalize $w=W_t/L$, so $0\le w(x,y)\le1$, and write $s=\sum w=S_t/L$. Let $D_{xx'}=\sum_y w(x,y)w(x',y)$ and $U=\sum_{x\ne x'}D_{xx'}$. By Cauchy–Schwarz on column sums and $w^2\le w$,
\[
 U=\sum_y(\sum_x w(x,y))^2-\sum_{x,y}w(x,y)^2\ge s^2/N-s.
\]
The proper normalized four-corner weight $F_t^*/L^4$ obeys
\[
 F_t^*/L^4
 =\sum_{x\ne x'}D_{xx'}^2
   -\sum_{x\ne x',y}[w(x,y)w(x',y)]^2
 \ge U^2/N^2-U .
\]
If $s\ge4N^{3/2}$ the last expression is $\gg s^4/N^4$. Hence for **large layers** $S_t\ge4LN^{3/2}$, we can use $S_t^4\ll N^4 F_t^*$ and interpolate without paying any degenerate rectangles. The small layers directly cost at most $4LN^{3/2}\sum_t S_t\le4LN^{11/2}$. Inserting the previous proper-kernel estimate gives
\[
 \boxed{E_4\ll
     L^2N^4\mathcal Q(V)^{1/3}+L N^{11/2}.}
\]
Thus $\rho$ transfers as $\min(\rho/3,1/2)$ instead of $\min(\rho/3,1/3)$. This is a combinatorial improvement of the floor, not a new power saving for $\mathcal Q$ itself.

**Numerical limit.** Even if one proved $\mathcal Q(V)\ll M^{o(1)}N^4$, the improved transfer gives only $M^{o(1)}N^{11/2}$: its main term is already $N^{16/3}$ and its small-layer floor $N^{11/2}$. Conversely, for any four increasing cube values $P_1<P_2<P_3<P_4$ choose $h=P_2-P_1$, $z=P_3-P_1$ and $k=P_4-P_3$. Their six differences have the required pattern. The four latent values are determined up to common translation by $(z,h,k)$, and the fixed nonzero difference $h$ has at most $L$ representations, so this yields $\mathcal Q(V)\ge\binom N4/L$. The aim of the discussion's transfer is an incremental saving below $N^6$ at the critical density, not directly the full $N^5$ target.

## 4. Overlapping endpoints in the rectangle count

The six forms are the six signed differences of $(0,h,z,z+k)$, namely $z,h,k,z-h,z+k,z-h+k$. Their coefficient vectors in $(z,h,k)$ have rank three and are pairwise nonproportional. Consider a value sextuple with at least one choice of chord witnesses in which two of its twelve endpoint positions coincide. No repeat is possible within a chord, since all six forms are nonzero. Thus there are at most $\binom62\cdot4=60$ choices of the two chords and of their shared endpoint positions. Fix one such choice, and choose the at most three endpoint values occupying those two chords. Their two values fix the two selected forms. Extend those independent forms to a basis using one of the four remaining forms (choose its index deterministically from the selected pair), and choose its two witness endpoints. The three forms determine $(z,h,k)$ uniquely, so there are at most $60N^5$ **value triples possessing an overlapping lift**. This does not assert that their total number of lifts is at most $60N^5$; divisor factors can separately handle that distinction.

For lifts with at most five distinct endpoint values, fix one of the finitely many equality patterns on the twelve slots and identify the root-cube variables accordingly. The three defining linear relations among the six chord values are $z-h=v_4$, $z+k=v_5$, $z-h+k=v_6$ when $v_1=z,v_2=h,v_3=k$. If one becomes a nonzero formal linear equation in the at most five root-cube variables, it fixes a variable with nonzero coefficient once all the others are assigned. The cubic map on positive integers is injective, so this gives $O(N^4)$ possible endpoint assignments. Otherwise there are three formal identities. Replacing each identified cube by its formal basis vector, the latent vertices $(0,h,z,z+k)$ become zero and three distinct roots of form $e_a-e_b$. Their pairwise differences are also roots because every chord connects different endpoint variables. Two such roots can differ by another root only when they share their positive index or share their negative index. If two share their positive index, their negative indices differ, so a third root that does not share this positive index would have to share both different negative indices, which is impossible. The negative-index case is the same. Thus all three roots have one common index and their support has at most four indices; all six chord vectors use just those indices. This also gives $O(N^4)$ assignments. Summing over the finite patterns proves the stronger overlapping claim for at most five distinct roots.
