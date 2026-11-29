# Thick rank-two cubic models: observer rows and coefficient cuts

Let $M\asymp L^2$ and $P_u=u+d[0,L-1]+D[0,L-1]$ be an integer rank-two progression. The cube queries are on roots $x\in[1,M]$, and the target is a fixed saving over $L$ roots in every translate. This note gives one unconditional thick deterministic family, a uniform-in-translation parameter count for generic thick models, and a separate marked-length reduction for any proper presentation. No theorem for every pair of thick steps is proved.

## 1. Coarse observer modulus with small remainders

Assume for fixed exponents $47/10<\alpha\le5$ and $\kappa>0$ that there is an integer $g\asymp L^\alpha$ and representations
$$
       d=g d_0+d_1,\qquad D=g D_0+D_1,\qquad
       W=(L-1)(|d_1|+|D_1|)\ll L^{\alpha-1-\kappa}.
$$
Assume $(d_0,D_0)\ne(0,0)$ and the steps have polynomial height in $M$. Then for every translation $u$,
$$
 \#\{1\le x\le M:x^3\in P_u\}
 \ll_{\alpha,\kappa,\eta} L^{\theta+\eta},\qquad
 \theta=\max\left\{
     \frac13,\ \frac{66-10\alpha}{19},\
     \frac{3(6-\alpha)}4,\ \frac{16}3-\alpha,\ 1-\kappa
   \right\}<1.
 \tag{1}
$$
Unlike the earlier subpower shear hypothesis, the observer quotients $d_0,D_0$ may grow as a fixed power of $L$.

To prove this, group the integer indices $i,j\in[0,L-1]$ by $b=d_0 i+D_0 j$. After shifting the common start to the smallest allowed remainder, each row lies in $[u'+gb,u'+gb+W]$ with the **same** $u'$ for every row. Within a row the admissible index pairs lie on one integer affine line in the box. They form a possibly empty finite progression in a primitive integer direction, so the *original row values* form an arithmetic progression of at most $L$ terms (a repeated value costs only one). The arbitrary integer translation does not affect this. Since $W<g$, at most two row bases below $g$ can meet positive cubes; count these by the [height-dependent rank-one bound](cubic-scalar-progression-cuts.md), giving $O_\eta(L^{1/3+\eta})$. This argument counts their original row values, not the entire enclosing interval $[u'+gb,u'+gb+W]$.

For the other rows use dyadic shells $u'+gb\asymp g T$, with $1\le T\ll L^6/g$. Enlarge to all integer $b$ in each shell (length $N\ll T$), whether or not that row is occupied. Any integer root in a row lies within $\delta_T\ll W(gT)^{-2/3}$ of
$$
                       f(b)=(u'+gb)^{1/3}.
$$
Its third derivative has size $\Lambda\asymp g^{1/3}T^{-8/3}$ throughout the shell. When $\delta_T$ is bounded below by a positive constant, the trivial $O(N\delta_T)$ estimate suffices; otherwise each row has at most one root and [Robert–Sargos, *A third derivative test for mean values of exponential sums with application to lattice point problems*, Corollary 2](https://perso.univ-st-etienne.fr/rool6510/robert-2003-acta.pdf) bounds the shell by
$$
 O_\eta(N\delta_T+N^{1+\eta}\Lambda^{3/19}+N^{3/4+\eta}+\Lambda^{-1/3}).
$$
The argument works for any location of the $b$-interval by translating the variable. For shells with no occupied rows the upper bound is immaterial. Using $N\ll T\ll L^6/g$, the four terms are bounded by $W L^2/g$, $L^{(66-10\alpha)/19+\eta}$, $L^{3(6-\alpha)/4+\eta}$, and $L^{16/3-\alpha}$, respectively. Rescale $\eta$ to absorb the number of dyadic shells. This proves (1), including $W=0$ by using a positive arbitrarily small $\delta_T$ in the same test.

This is a genuinely thick family. For example take $b_0=\lfloor L^{1/5}\rfloor,\ g=b_0\lfloor L^{23/5}\rfloor,\ d=g(b_0+1)+1,\ D=g b_0$. Then $d,D\asymp L^5,\ g\asymp L^{24/5}$, and $\gcd(d,D)=1$ because $b_0\mid g$. For nonzero integer $(s,t)$ with $\max(|s|,|t|)\le L^{1/10}$, the integer $(b_0+1)s+b_0t$ cannot vanish; thus
$$
                       |sd+tD|\ge g-L^{1/10}.
$$
There is no small physical combination with subpower coefficients. But the observer remainders are $1,0$, giving $W\le L$ and (1). The GAP is proper since the coprime relation vector between its steps has both coordinates of size $\asymp L^5$.

By fixing the starting endpoint $a$, (1) bounds ordered chords $a^3-b^3\in P_u$ by $O_\eta(n L^{\theta+\eta})$ for $n=|A|\asymp L$. Translation by $a^3$ and reflection preserve the observer condition. This is a fixed marked saving over $n^2$, applicable before forgetting the actual endpoints; it is not by itself the full $n^5$ collision bound.

## 2. Generic thick coefficients, simultaneously over all translations

Let $B\subset[1,M]$ be any fixed set of possible roots of size $m$, and select positive $d,D$ independently as integers in $[R,2R]$ for $R\ge L$. Define $I(d,D)$ to count ordered pairs of distinct roots $x,y\in B$ for which
$$
          x^3-y^3=d i+D j\qquad (|i|,|j|\le L)
$$
has a representation. Then
$$
             \mathbb E_{d,D} I(d,D)
      \ll m^2\left(\frac{L\log(2L)}R+\frac{L^2}{R^2}\right).
      \tag{2}
$$
For fixed nonzero difference and fixed $(i,j)\ne(0,0)$, solutions of the linear Diophantine equation are absent or lie in one progression of direction $(j,-i)/\gcd(i,j)$. Thus the box contains $O(1+R\gcd(i,j)/\max(|i|,|j|))$ solutions. Moreover
$\sum_{0<\max(|i|,|j|)\le L}\gcd(i,j)/\max(|i|,|j|)\ll L\log(2L)$: write $(i,j)=g(i_0,j_0)$ with primitive vector and group the latter by max norm $r$; there are $O(r)$ with that norm, each contributes $1/r$, and there are at most $L/r$ multiples. This proves (2), with axes included.

If any translate of the GAP contains $K$ distinct cubes from $B$, their ordered differences give at least $K(K-1)$ pairs counted by $I(d,D)$. There is therefore **no union cost over the translations** in Markov's inequality. For $B=[1,M],\,M\asymp L^2,\,R\asymp L^5$, the mean in (2) is $O(\log L)$. In particular uniformly over all $u$, for any fixed $\delta>0$, the cube count is $\le L^\delta$ outside an $O_\delta(L^{-2\delta}\log L)$ fraction of coefficient pairs. At $R\ge L^{3+\kappa}$ the mean is $O(L^{2-\kappa}\log L)$, which is already a fixed average power saving at root count $L$. If $B=A$ has size $n\asymp L$, the average number of marked chords is smaller by a factor $L^2$.

One can also count absolute exceptional parameters independently of $R$: if a translate contains $K\gg_\eta M^\eta L^{1/3}$ cubes from $B$, then at least a fixed proportion of ordered triples of their coordinate points are noncollinear. This follows from the rank-one bound on every integer affine line through two points of the coordinate box, whose ordered lattice points give at most $L$ terms in their scalar image. Pick one coordinate representative per cube (even if the GAP is not proper). Any noncollinear triple of coordinate points fixes $d,D$ from the two independent difference equations; the translation cancels. Counting the two integer difference vectors and the three roots gives at most $O(m^3 L^4/K^3)$ exceptional pairs $(d,D)$ in total. For this refinement, restricting steps to polynomial height makes the rank-one bound uniform. Neither parameter estimate controls an adaptively extracted exceptional coefficient pair.

## 3. A deterministic marked-length lattice cut

Suppose $P_u$ is proper, and fix $1\le H<L$. Let a horizontal length $p>0$ be exceptional if
$$
     p\mid d i+D j\quad\text{for some }(i,j)\ne(0,0),\quad \max(|i|,|j|)\le H .
$$
Properness makes the integer on the right nonzero for every such vector. If $d,D$ have polynomial height, enumerating divisors gives $O_\eta(M^\eta H^2)$ exceptional lengths. If the retained length multiplicities $L(p)=\#\{(a,b)\in A^2:a-b=p\}$ are at most $K_{\rm len}$, this removes at most $O_\eta(M^\eta K_{\rm len}H^2)$ actual chord marks. For example with ordinary Sidon input, $H=L^{1-\delta}$ gives a power saving in the marked count; $K_{\rm len}H^2\lesssim n^{5/3}$ also gives the [mixed $n^5$ absorption cut](direct-energy-bridge.md), by the usual chord multiplicity bound.

For a nonexceptional $p$, any two admissible coordinates in the presentation of a marked value divisible by $p$ have max-norm separation greater than $H$: their difference solves the defining homogeneous congruence. Thus the number of candidate scalar values from $P_u$ divisible by such a length is $O((1+L/H)^2)$ for every translate. This exhibits a thin physical-amplitude list for each genuine $p=a-b$ even when neither original physical row is thin. It does not yet save in total: one candidate per each of $\asymp n^2$ possible occupied lengths is compatible with this bound. Exploiting that the quotient must be the quadratic center of the actual chord, rather than just an arbitrary coordinate candidate, is a separate obstruction in the remaining case.
