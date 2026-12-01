# Pure cubic, true nonzero chord with small quotient by a prescribed q

For positive x,y<=M put D_A(v)=#{(x,y) in A²:x³−y³=v}. For any integer
q>=1, K>=1, define c(q)=prod_{p^e||q}p^{e mod 3}, i.e. the quotient
after removal of the largest cube divisor. Uniformly in A subset [1,M],

    sum_{0<|k|<=K}D_A(kq) <<_eta M^eta ( sqrt(K) + K^{2/3}/c(q)^{1/3} ).  (1)

The zero chord must be removed. The estimate counts true ordered
pairs, not mere quotient classes. K can be truncated at M³/q, and q>M³
is vacuous. There is no arbitrary translate b in (1).
The q=1 exponent 2/3 is sharp by all x,y in a small initial interval
of length comparable to K^{1/3}.

**Primitive bound.** For coprime positive u>v suppose d|u³−v³ and
(u³−v³)/d <= X. Write N=u²+uv+v². For some d1 d2=d there are
u−v=d1 a and N=d2 b with positive a,b and ab<=X.
There are divisor-many possible splits; no uniqueness or coprimality
of d1,d2 is required.

Fix a. The congruence 3v²+3d1 a v+(d1 a)²=0 mod d2 has at most M^eta
admissible primitive classes of v mod d2. Indeed d2 has no factor 2
because the primitive norm is odd. Any common prime of u−v and N is 3;
at this prime v_3(N)=1 when 3 divides the difference (then v is a unit)
and N is a unit otherwise. At odd p !=3 dividing d2 the difference is
a unit, hence the quadratic has discriminant -3(d1 a)² a unit and at
most two simple roots, each uniquely lifted. The possible factor 3
contributes a constant. Since N<=d2 X/a and v<=sqrt(N), the number is

    << M^eta (1 + sqrt(X/(a d2))).

Fix b instead. There are O(M^eta) primitive positive norm
representations N=d2 b. Indeed v is a unit modulo N, and
u/v mod N must solve z²+z+1=0 mod N. There are at most 2^{omega(N)}
solutions by the same primitive-local argument (3 has exponent at most
1). For fixed z, every vector (r,s) of the lattice r=z s mod N has
N|r²+rs+s². Nonzero vectors therefore have Euclidean length >=c sqrt(N)
by positive definiteness; all target vectors have length <=C sqrt(N).
Elementary disk packing bounds the number per z by an absolute constant.
The harmless N=1 case is empty.

Also a<=(d2 X/d1²)^{1/3}=U since (u−v)²<=N.
If U<=sqrt X, sum the fixed-a bound up to U to get
<< M^eta (sqrt X+X^{2/3}/(d1 d2)^{1/3}).
If U>sqrt X then d2>d1² sqrt X. For a<=sqrt X, the same bound summed
is O(M^eta sqrt X); if a>sqrt X then b<sqrt X and the fixed-b estimate
does the same. Thus for all fixed d the number of primitive pairs is

    << M^eta (sqrt X+X^{2/3}/d^{1/3}).

**Restore the common divisor.** Write x=m u,y=m v, h=(m³,q),
d=q/h, X=K h/m³. Only X>=1 is relevant. For the sqrt X terms
sum_{m>=1}(h/m³)^{1/2} << M^eta: clip each exponent of m at
ceil(v_p(q)/3) for p|q to get t|q; then h<=t³, so extend m/t to all
positive integers and sum z^{-3/2}. For the other terms one needs

    sum_{m>=1}(m³,q)/m² << M^eta prod_{p^e||q}p^{floor(e/3)}.

Factor the convergent positive series. At p|q the greatest exponent
of p in p^{min(3j,e)-2j} is floor(e/3), including when e=2 mod 3
with two equal maxima; both geometric tails cost an absolute constant.
Away from q the product is bounded by zeta(2). Since
X^{2/3}/d^{1/3}=K^{2/3}h/(q^{1/3}m²), this proves (1), allowing
the reflected orientation.

**Comparison with a proposed rank-three coordinate face application.**
If near-linear actual cube hits lie in a rank-three coefficient box of
volume n^{2+o(1)}, n~sqrt(M), consider a pair of steps with gcd
g=n^gamma; its faces have score span n^f and there are n^t faces.
Cauchy forces n^{2-t-o(1)} nonzero same-face pairs for t<1 fixed.
(1), for k up to n^f/g, formally excludes the strict-margin regimes

    f < min(4-2t+gamma, 3-3t/2+gamma+(log_n c(g))/2).

This comparison is true but not a new surviving case for ordinary
coordinate faces with coprime transverse step at near-maximal energy:
the actual roots give a stronger joint bound. On a populous valuation
state modulo g put h as in the translated comb proof and g'=(g,h³).
Then all its scores are 0 mod g'. If the transverse coefficient is a
unit mod g (or has subpower gcd), only one transverse index modulo
g' (up to subpower losses) is permitted. The actual difference labels
of that state thus lie in a coefficient box of volume
O(n^{2+o(1)} max(1,L_3/g')/L_3). The true binary chord multiplicity
is M^{o(1)}. On a state with n^{1-o(1)} roots this forces g'=n^{o(1)}
for any fixed t>0. The good root classes then have physical pitch
h g/g'>=g n^{-o(1)}. At critical near saturation one may use the
prior localized Hughes--Wooley argument to keep n^{1-o(1)} roots
at x>=n^{2-o(1)} (with suitably hierarchical fixed loss parameters);
same-face root scores there have spacing >=n^{4+gamma-o(1)} in each
of M^{o(1)} classes. This requires

    f >= 5+gamma-t-o(1),

which already dominates the first threshold above for t>0. In
particular gamma=log_n c(g)=2.4 is NOT a new example. These exclusions
are necessary conditions, not a universal refutation of rank three.
