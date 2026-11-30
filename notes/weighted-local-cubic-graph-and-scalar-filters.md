# Weighted local graph bounds and the scalar cubic obstruction

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|$, and $P$ be a fixed integral cubic. This note applies the two-dimensional weighted graph estimate of [Xie–Zhang, arXiv:2610.37423v2, Lemma 3.1](https://arxiv.org/html/2610.37423v2#S3) to **actual integer cubic scalar collisions with local row restrictions**. No ordinary or square moment equality is assumed. The unrestricted scalar eighth moment remains open. In particular none of these bounds gives scalar orthogonality for a general projection of the planar curve.

## 1. Weighted restriction along the integer cubic graph

Write $G_{E,P}(\alpha,\beta)=\sum_{x\in E} w_x e(\alpha P(x)+\beta x)$ with arbitrary complex coefficients supported on a finite $E\subset[1,M]$. For fixed $P$ and all $\eta>0$,
\[
 \|G_{E,P}\|_{L^6(\mathbb T^2)}\ll_{P,\eta}M^\eta\|w\|_2,
 \qquad
 \|G_{E,P}\|_{L^8(\mathbb T^2)}^8\ll_{P,\eta}M^\eta|E|\|w\|_2^8.\tag{1}
\]
Here no hypothesis about the actual set $E$ being an interval or being separated modulo any selected prime is used. The proof gives polylogarithmic losses before replacing them by $M^\eta$.

For pure cubes, split nonzero integer $x$ by its exact $3$-adic valuation $v$, then write $x=3^v(r+3u)$ with $r\in\{-1,1\}$. The integer graph $(x,x^3)$ on this branch is an invertible affine integer image of $(u,\phi_r(u))$, where
\[
 \phi_r(u)=u^3+r u^2,
 \qquad (r+3u)^3=r^3+9r^2u+27\phi_r(u).
\]
For $u+v_0=w+z$ the four-point difference of $\phi_r$ is
\[
 \phi_r(u)+\phi_r(v_0)-\phi_r(w)-\phi_r(z)
 =(u-w)(u-z)\bigl(3(u+v_0)+2r\bigr).
\]
The final factor is a $3$-adic unit for all $u,v_0\in\mathbb Z_3$, so their condition (3.5) holds exactly on the entire 3-adic graph. Their Lemma 3.1 supplies a uniform weak $L^6$ bound per branch. An invertible integer linear frequency map preserves distributions by pushforward of Haar measure; translations only modulate the sum. Use the equivalent Lorentz norm $\sup_{B\text{ measurable}} |B|^{-5/6}\int_B|G|$, which obeys the triangle inequality, then Cauchy over the $O(\log(2M))$ branches. The weak $L^6$ bound for the whole sum is $O(\sqrt{\log(2M)}\|w\|_2)$. A possible $x=0$ contributes one coefficient. Integrate the tail up to $\|G\|_\infty\le\sqrt{|E|}\|w\|_2$ to obtain (1).

For $P(X)=aX^3+bX^2+cX+d$, $a\ne0$, put $X=3ax+b$ and use
\[
 27a^2 P(x)=X^3+(9ac-3b^2)X+2b^3-9abc+27a^2d.
\]
Both planar frequency vectors $(x,P(x))$ and $(X,X^3)$ are related by an affine integer map of nonzero determinant in the direction needed for distribution preservation; the negative and zero transformed roots present no difficulty. This proves (1) for every fixed cubic.

## 2. Exact scalar row filters from modular coefficient compression

Let $m=p^j$ with $j\ge1$. Consider $k+k$ collisions ($k=3$ or $4$) with actual pairs $x_i,y_i$ in the same row $r_i\bmod m$, but the $k$ rows can differ completely. On these rows assume $p\nmid P'(r_i)$. The pure-cube case $p=3$ with $p\nmid r_i$ is also allowed, with one extra factor of 3 handled below. Write $n_r=|A\cap(r+m\mathbb Z)|$ and $\Delta=\max_r n_r$. Then the exact scalar count on this paired pattern is
\[
 \begin{aligned}
 k=3:&\quad O_{P,\eta}(M^\eta n^3(1+M/m^{4/3})),\\
 k=4:&\quad O_{P,\eta}(M^\eta(\sum_r n_r^{5/4})^4(1+M/m^{5/4}))
       \ \le O_{P,\eta}(M^\eta n^4\Delta(1+M/m^{5/4})).
 \end{aligned}\tag{2}
\]
For example the first bound is a power below $n^4$ if $M\asymp n^2$ and $m\ge n^{3/4+\varepsilon}$, and the second is below $n^6$ on light rows $\Delta\le n^{1+o(1)}/m$ when $m\ge n^{4/9+\varepsilon}$. When $m\ge n^{8/9+\varepsilon}$ in this light regime, (2) reaches $M^\eta n^5$ for that selected family. These bounds do **not** require that its actual ordinary or square defect is zero.

Indeed $u_i=(x_i-y_i)/m\in\mathbb Z$, and the exact scalar equality implies
\[
 \sum_i P'(r_i)u_i\equiv0\pmod m
\]
by Taylor expansion and division by $m$. At $p=3$ for pure cubes with unit roots, divide by $3m$ instead: the quadratic term contains another factor $m$, and the cubic coefficient $m^2/3$ is divisible by $m$ because $j\ge1$. The effective derivative residues are then $r_i^2$, which are units.

For a list of $d$ unit derivative residues, consider the $m$ multiples of its vector in $[0,m)^d$ and partition the cube into fewer than $m$ boxes of side $O(m^{1-1/d})$. The difference of two points in a common box gives a nonzero multiplier modulo $m$ and simultaneous representatives $c_i$ of size $O(m^{1-1/d})$. Every $c_i\ne0$, since every derivative residue is a unit and the multiplier is nonzero modulo $m$; the multiplier itself need not be a unit. Hence $\sum c_i(x_i-y_i)\equiv0\pmod {m^2}$, leaving only $O(1+M/m^{1+1/d})$ possible exact weighted horizontal defects. With $d=k$ this is the asserted label budget. For each given label the exact count is a Fourier coefficient in $\beta$ of $\int\prod_i|G_{A_{r_i},P}(\alpha,c_i\beta)|^2\,d\alpha$ with unit indicator weights. By Hölder and the measure preservation of $\beta\mapsto c_i\beta$ for $c_i\ne0$, (1) bounds it by $M^\eta\prod_i n_{r_i}$ for $k=3$, or $M^\eta\prod_i n_{r_i}^{5/4}$ for $k=4$. Sum over the actual row choices. The weights and the residue label can depend on the row pattern; no equality with a predetermined unweighted lower moment was used.

### Unpaired profiles and independent proof comparison

The same argument works if all $2k$ slots have prescribed residues $a_i\bmod m$, with signs $\epsilon_i$, without any pairing. The scalar equality implies $\sum_i\epsilon_i P'(a_i)(x_i-a_i)/m$ lies in one class mod $m$, whose offset comes from $-\sum_i\epsilon_i P(a_i)/m$ (if this integer does not exist there is no solution). With $d$ distinct nonzero unit derivative residues, compress these $d$ coefficients exactly as above; the resulting linear combination of the roots lies in one affine class mod $m^2$, with $O(1+M/m^{1+1/d})$ labels. The special $p=3$ pure-cube version requires divisibility of the constant sum by $3m$ and then divides by $3m$. The per-label planar bound is $M^\eta\prod_i n_{a_i}^{1/2}$ for $k=3$ and $M^\eta\prod_i n_{a_i}^{5/8}$ for $k=4$. Profiles with few independently selected labels need not be cross-sign pairings. For example, a fixed unpaired profile shape of multiplicities $(4,1,1)$ across three distinct rows, with $k=3$ and $\Delta\le n^{1+o(1)}/m$, has geometric profile mass $\sum_r n_r^2(\sum_r\sqrt{n_r})^2\le n^2\Delta m=n^{3+o(1)}$. The same happens for $(3,2,1)$, by $\sum n_r^{3/2}\le\sqrt\Delta\,n$. In contrast, all arbitrary regular profiles include up to $O(m^{2k-1})$ residue choices (a single polynomial residue equation, and finitely many regular roots for the final coordinate). Even at uniformly light row cap their profile mass can incur $m^{k-1}$ above the balanced matched-row case for $k=3$, or the analogous larger loss for $k=4$. Coefficient compression alone does not absorb this.

For fully prescribed individual rows a simpler **stronger** upper is available accidentally: the ordinary defect of the moment of a *single* row is already divisible by $m^2$, by Taylor and its one unit derivative value. Thus $\|F_{A_r,P}\|_{2k}^{2k}\ll M^\eta(1+M/m^2)n_r^3$ for $k=3$ and similarly with $n_r^5$ for $k=4$ using (1) (and the same pure-cube branch at 3). Hölder over the individually prescribed scalar rows gives fixed-profile estimates with label cost $1+M/m^2$ instead. For the fully aligned pairing, Minkowski over $\sum_r|F_{A_r}|^2$ gives that improvement directly. The usefulness of the weighted construction is explicit **joint mixed congruence** with a free exact label and the potential to choose profiles adaptively; it is not a stronger cardinality bound than simple scalar row Hölder when all slots are independently pinned to a common fine modulus. Nor do these counts beat the sparse CRT inverse just by taking $m$ to be its dominant prime: the extracted subset has simultaneous small-prime row constraints and a much smaller raw count. A useful follow-on would need to bound a signed sum over latent profiles rather than insert the individual-row bounds one by one.

## 3. A precise obstruction to copying the graph proof onto a scalar local filtration

The algebraic step in [Xie–Zhang, Proposition 3.4(2) and (3.36)](https://arxiv.org/html/2610.37423v2#S3) is not just a formal martingale estimate. It uses *two* equal-frequency coordinates to conclude a genuine pairing of local graph cells, and to separate siblings from different parents in different slope lattices. There is a dimensional obstruction to imposing the analogous property in the scalar Fourier torus. For any finite integer frequency set $S$, use the nested scalar residue partitions mod $p^j$ for a fixed prime $p$. If ordered **nonzero difference** multiplicities of occupied residue labels are $\le B$ at all levels, consider the child labels modulo $p^{j+1}$ sharing a parent mod $p^j$. Their nonzero ordered differences take only the $p-1$ values $p^j,\ldots,(p-1)p^j\bmod p^{j+1}$. Thus $\sum_{r}k_r(k_r-1)\le(p-1)B$, where $k_r$ is the number of occupied children of parent $r$. The number of occupied labels grows by $\sum_{k_r>0}(k_r-1)\le(p-1)B/2$ per level. Starting at one label, after $O(\log_p(2M^3))$ levels sufficient to distinguish the cube frequencies of $A$, this forces
\[
 n\ll 1+Bp\log_p(2M).
\]
In particular the most literal scalar analogue of exact pair matching ($B=1$ or $B=O(1)$) could only treat logarithmically many roots for any fixed prime. Replacing exact disjointness by subpower uniformly bounded multiplicity is still impossible at power-density cardinalities. This is a structural obstruction to that particular support argument, not a lower bound on the true scalar moment.

The obstruction persists even inside regular local cubic branches, before invoking real sparsity. For odd $p$ and a fixed unit $r$, write $x=r+p^j u$. For $p>3$ normalize scores by $f(u)=((r+p^j u)^3-r^3)/p^j$; for $p=3$ divide by $3p^j$. In both cases $f$ is a $p$-adic isometry and bijection of $\mathbb Z_p$ because its linear coefficient is a unit and higher terms are divisible by $p$. For a regular four-point scalar modular pattern take $u=0,v=2,w=1$ and solve $f(z)=f(2)-f(1)$. Then $z\equiv1\bmod p$ and the colour lists $(0,2)$ and $(1,1)$ are different. Also $v_p(z-1)=j$: $f(z)-f(1)=f(2)-2f(1)$ has valuation $j$ from the quadratic coefficient. Modulo $p^{j+1}$ one has $z-1\equiv 2p^j/r$ (interpret $r^{-1}$ in $\mathbb Z_p$); the cubic term in $f(2)-2f(1)$ is divisible by $p^{j+1}$ also at $p=3$. The actual root ordinary and square differences of the p-adic four-tuple then both have valuation exactly $2j$, with the leading normalized square residue $-2\bmod p$. Choosing positive integer lifts approximates this configuration to arbitrarily high modulus while preserving the differing child labels, distinct roots, and nonzero lower defects. This is a modular counterexample to a scalar generalization of the pairing rule; it is **not** a claim that the resulting finite positive integers have equal exact cube sums. Any global resolution needs a new ingredient tying the local congruence to real integer memberships or to signed scalar frequencies.
