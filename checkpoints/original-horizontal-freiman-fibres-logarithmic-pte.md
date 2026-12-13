# Horizontal Freiman fibres and fixed-order vertical tests

**Proved here:** a common angular band at fixed orders; dense genuine Freiman graphs and a pair of actual univariate lifts under a small vertical palette; and a fixed-order strip bound on each rich horizontal score fibre. No constant-fold vertical expansion or unrestricted eighth-moment bound is concluded.

Let \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), with \(M=n^{2+o(1)}\), and let \(f\in \mathbb Z[t]\) be a fixed cubic with nonzero leading coefficient. Put \(B=\{(x,x^2):x\in X\}\), \(Y=f(X)\), and
\[
\mathcal V=\{(x,x^2,f(x)):x\in X\}.
\]
An order-\(j\) vertical word is a pair of \(j\)-tuples of actual roots with the same first two sums and different \(f\)-sum. Thus its difference of cubic sums is nonzero; repeated roots are allowed. A smaller order can be padded to a specified larger order by adding identical roots. All word counts below refer to integers, not to modular aliases.

## 1. Weighted critical input and large actual fibres

Write \(F(\theta,\gamma)=\sum_{x\in X}e(\theta_1x+\theta_2x^2+\gamma f(x))\). Wooley, [Nested efficient congruencing and relatives, Theorem 1.1, equation (1.2)](https://arxiv.org/pdf/1708.01220), applies with \(s=6\), the complex weight \(1_X(x)\) (allowed to vanish), height \(M\), and polynomial list \((t,t^2,f(t))\), whose Wronskian is the nonzero constant \(12[t^3]f\). In particular
\[
\int_{\mathbb T^3}|F|^{12}\ll_{f,\epsilon}M^\epsilon n^6.
\]
The height loss is subpower here. The full-interval estimate with \(M^6\) would not suffice. Interpolation by \(|F|\le n\) extends this to \(\int |F|^{2k}\ll M^\epsilon n^{2k-6}\) for \(k\ge6\). By Cauchy on the physical \(k\)-tuple sums, \(|k\mathcal V|\ge n^{6-o(1)}\).

In the absence of an order-\(k\) vertical word, projection \(\pi_{12}:k\mathcal V\to kB\) is injective. Thus \(Q=kB\) has size \(n^{6-o(1)}\) in a box of side lengths \(O_k(M)\) and \(O_k(M^2)\). There is a true function \(\phi:Q\to\mathbb Z\) assigning the common \(f\)-sum. If order \(rk\) is also forbidden, then \(\sum_{i=1}^r\phi(q_i)\) is determined by the true integer \(\sum q_i\). This is a Freiman property on \(Q\), not an affine extension yet.

For a single colour \(s\in kY\), put
\[
D_s=\{(u,v):(u,v,s)\in k\mathcal V\}.
\]
There is a colour with \(m=|D_s|\ge n^{6-o(1)}/|kY|\). For every fixed \(r\), the translates of \(rD_s\) by one chosen lift in \(2\mathcal V\) per distinct colour in \(2Y\) are disjoint in the horizontal box if order \(rk+2\) is forbidden: an overlap would compare different colours at an identical horizontal integer vector. Hence
\[
|rD_s|\cdot |2Y|\ll_{k,r} M^3.
\]
On a monotone same-tail subset of size \(\gg_f n\), all but finitely many binary \(f\)-sums have multiplicity \(M^{o(1)}\) by the usual cubic two-root divisor factorization: depress the cubic on an integer translate/scale, then use the nonzero root-sum factor; the zero-sum exception is absent on that tail. Consequently \(|2Y|\ge n^{2-o(1)}\). In the critical near-sixth low-fold model \(|kY|\le n^{2+o(1)}\), this produces an actual horizontal low-fold set of size \(n^{4+o(1)}\), together with a near-tiling by \(n^{2+o(1)}\) different score colours. A nonzero actual chord \((x-y,x^2-y^2)\in D_s-D_s\), with \(f(x)\ne f(y)\), already gives a vertical word of order \(k+1\).

Separately, absence at order seven gives the unweighted-maximal test
\[
\max_{\theta\in\mathbb T^2}|F(\theta,\gamma)|\ge n^{1-o(1)}
\qquad\text{for every real }\gamma.
\]
Indeed, \(\int_\theta |F(\theta,\gamma)|^{2i}\) is constant for \(i=6,7\) by exact horizontal comparison. At \(i=6\) its value is the weighted cubic moment above, at most \(n^{6+o(1)}\). At \(i=7\), horizontal Cauchy and the physical box give at least \(n^{14}/O(M^3)=n^{8-o(1)}\). This test is critical for the naive maximal argument: a physical lower-angle covering costs \(M^3\), making the weighted twelfth-moment maximal bound \(M^{3+o(1)}n^6=n^{12+o(1)}\), with no saving.

## 2. Exact common angular band, valid for every real top phase

Fix \(k=6\) and a largest true fibre \(D=D_s\) from §1. Let \(U(\theta)=\sum_{q\in D}e(\theta\cdot q)\), \(W_r(\theta)=|U(\theta)|^{2r}\). For integers \(r,j\ge1\), in the absence of a vertical word at order \(rk+j\),
\[
\int_{\mathbb T^2}W_r(\theta)|F(\theta,\gamma)|^{2j}\,d\theta
=
\int_{\mathbb T^2}W_r(\theta)|F(\theta,0)|^{2j}\,d\theta
\quad(\gamma\in\mathbb T).                                      \tag{1}
\]
Expand by orthogonality. Each equality of horizontal vectors compares two actual words of length \(rk+j\). The \(rk\)-root parts on the two sides both have score \(rs\), so the \(j\)-root test itself has exact score defect zero. There is no average over \(\gamma\) or over the fibre. For \(j=1\), the condition of identical \(f\)-values can allow finitely many distinct roots only. By first removing \(O_f(1)\) roots and retaining one root per \(f\)-value this case is exactly \(n\int W_r\). This removal is optional: the direct bound \(\ll_f n\int W_r\) also suffices, by \(|\widehat W_r|\le\int W_r\) and at most three integer roots per \(f\)-value.

Use a sufficiently small physical box \(|\theta_i|\le c_k/(M^i\sqrt{j+r})\) at zero. Quadratic expansion of the real parts gives \(|F(\theta,0)|\ge n(1-O_k((j+r)^{-1}))\) and \(|U(\theta)|\ge m(1-O_k((j+r)^{-1}))\) there. Thus (1) is at least
\[
c_k\,m^{2r} n^{2j} /(M^3(j+r)).
\]
For a fixed \(\sigma>0\), define the actual horizontal band
\[
\mathcal E=\{\theta: |U(\theta)|\ge m n^{-\sigma}\}.
\]
Its complement contributes at most \(n^{2j}m^{2r-1}n^{-2(r-1)\sigma}\), using \(\int |U|^2=m\). If \(m\ge n^{3+\eta-o(1)}\), \(r>1+2/\sigma\) suffices to make this contribution negligible, uniformly for \(j=O(\log n)\). On the band, (1) at \(j=1\) and \(\int W_r\le m^{2r-1}\) give
\[
\max_{\theta\in\mathcal E}|F(\theta,\gamma)|
\ \ge\
n\left(\frac{c_f m}{nM^3(j+r)}\right)^{1/(2j-2)}
\qquad(j\ge2).                                                   \tag{2}
\]
The same actual band works for every real \(\gamma\).

For later use, cover the band by physical rectangles of mesh \(\asymp_k n^{-\sigma}/M^i\) in coordinate \(i\), using a point of the band as centre of each nonempty rectangle. The derivative bounds \(\|\partial_i U\|_\infty\ll_k m M^i\) imply that a fixed fractional smaller rectangle at each centre has \(|U|\ge m n^{-\sigma}/2\); by a bounded-colour separation these small rectangles have bounded overlap. Parseval then gives at most \(O_k(M^3m^{-1}n^{4\sigma})\) centres. Replacing any point of \(\mathcal E\) by its chosen centre changes \(F\) by \(O_k(n^{1-\sigma})\), uniformly in \(\gamma\).

## 3. Subpower vertical inventories and a fixed-order strip bound

The exact zero-defect conclusions have the following robust form. Let \(K_i\) count distinct *true* \(f\)-differences between two \(i\)-root words with exact agreement of the first two sums, including zero. Each horizontal fibre of \(i\mathcal V\) has size at most \(K_i\), by subtracting any one genuine member. Thus if \(K_k=n^{o(1)}\), the domain \(Q=kB\) is still dense to subpower loss in the physical horizontal box, even if there is more than one actual \(f\)-value at a point. Select any one genuine \(\phi(q)\) per point; a prescribed horizontal difference between two \(r\)-word \(Q\)-sums has at most \(K_{2rk}\) possible \(f\)-differences, by subtracting any one representation. For distinct horizontal translates of \(rD_s\) by one representative of each colour in \(2Y\), replace disjointness by multiplicity at most \(K_{rk+2}\), by the same argument.

There is a nontrivial fixed-order strip bound. In [Lai–Wu v2, Proposition 2.2](https://arxiv.org/pdf/2611.32210v2), use its *indicator* bound
\[
I_8(1_T)\ll_\epsilon M^\epsilon |T|^4\max(M^{41/88},|T|^{1/2}).
\]
Here \(T\) is obtained by integral depression \(t=\pm(3ax+b)\) on a same-sign subset of \(X\) of size \(\gg_f n\), ignoring any zero, for \(f=ax^3+bx^2+cx+e\). The new height is \(O_f(M)\). A four-word comparison at fixed original first sum and fixed \(f\)-sum is equivalent to comparing the pure transformed first and cubic sums because the depressed residual is affine in \(t\) with fixed coefficients and the fourth count is fixed. Cauchy gives \(|4\{(x,f(x)):x\in X\}|\ge n^{135/44-o(1)}\). As the first coordinate has only \(O_f(M)\) possible readings, one genuine first sum has at least \(n^{47/44-o(1)}\) different fourfold \(f\)-scores. Choose one actual four-word representative per score, all with this same first sum. Translate \(D_s\cap(I\times\mathbb Z)\) by these representatives. The first range is still a single fixed translate of \(I\), the second has length \(O_k(M^2)\), and overlap at any point is at most \(K_{k+4}\). Therefore, for any real interval \(I\),
\[
 |D_s\cap(I\times\mathbb Z)|\ll_{f,k}
  K_{k+4} (|I|+1)n^{129/44+o(1)}.
\]
In particular the true first projection of a largest critical near-sixth \(D_s\) has at least \(n^{47/44-o(1)}\) distinct values if the relevant vertical inventory is subpower. Neither density of this projection in an interval nor a second analogous exact-row bound is inferred.

For the fixed-order angular test when \(K_{6r+j}\) is merely subpower, the nonnegative real function \(J(\gamma)=\int W_r(\theta)|F(\theta,\gamma)|^{2j}\,d\theta\) has nonnegative coefficients on at most \(K_{6r+j}\) true top gaps. Its constant coefficient is at least \(J(0)/K_{6r+j}\), because \(J\ge0\) bounds the magnitude of every coefficient by the constant one. As \(J(\gamma)\le J(0)\), on a set of phases of measure at least \(1/(2K_{6r+j})\) it is at least \(J(0)/(2K_{6r+j})\). The use of \(j=1\) for weighted \(L^2\) can be retained with the bound
\[
\int W_r|F(\theta,\gamma)|^2\le (n+M^{o(1)}K_{6r+1})\int W_r,
\]
up to fixed constants. For each nonzero surviving \(f(x)-f(y)\), fix the signed divisor \(x-y\); a nonzero-leading quadratic has at most two possible remaining roots. The zero gap costs only \(O_f(n)\). Thus (2), up to subpower losses, holds on this \(n^{-o(1)}\) set of phases, with the same actual band and all orders fixed. Independently, the unmasked order-seven test in §1 works on a set of measure \(n^{-o(1)}\): the sixth horizontal moment is at most \(K_6\) times its weighted cubic counterpart, and the seventh near-maximal \(\gamma\)-set has measure \(\ge1/(2K_7)\) by the same positivity argument.

Letting \(j\) grow proportionally to \(\log n\) in the common-band test can create a true near-unit amplitude, but is not a fixed-order argument. For logarithmic orders, use instead the stronger and assumption-free [projected-spectrum result already on main](../notes/original-logarithmic-fold-vertical-cubic-expansion.md): a single actual horizontal row carries \(n^{3-\epsilon}\) vertical values. The common band, horizontal Freiman graph, and strip constraint here concern fixed orders and are separate.

## 4. Exact near-full section and the next falsifiable test

For the fixed-fold route, take \(Q=kB\), \(k\ge6\), and periods \(P_i>4kM^i\), \(P_i=O_k(M^i)\). The image of \(Q\) in \(\Gamma=\mathbb Z/P_1\times\mathbb Z/P_2\) is injective and has relative density \(n^{-o(1)}\), if there is no order-\(k\) vertical word. Pick \(J=n^{o(1)}\) translates \(t_i+Q\) covering \(\Gamma\) (independent uniform shifts, union bound). Choose a genuine \(q(z)\in Q\) and a tag \(\iota(z)\) representing each \(z\), and set \(\Phi(z)=\phi(q(z))\). For every \(z,z'\), the true defect
\[
\Phi(z)+\Phi(z')-\Phi(z+z')
\]
is determined by the three tags and \(O_k(1)\) physical wrap possibilities in the two coordinates, provided order \(3k\) is forbidden. Indeed \(q(z)+q(z')-q(z+z')\) is determined by those tags and wraps; comparing two representations of the same true lower difference is an order-\(3k\) collision. Thus the defect palette is of size \(n^{o(1)}\). Likewise, for a true root chord \(d=(x-y,x^2-y^2)\), the true residual
\[
\Phi(z+\bar d)-\Phi(z)-(f(x)-f(y))
\]
belongs to a single common palette of size \(O_k(J^2)\) as \(z,x,y\) vary, by two tags and two bounded physical wrap coordinates. The order required for this comparison is \(2k+1\). Both palettes are actual bounded signed sums of original scores and thus have small fixed-fold growth in the near-sixth model. Arbitrary shifts were used only to select from true domains; no lift of the shifts is asserted.

The product structure of \(\Gamma\) now makes a genuine further reduction without a chart assumption. Write \(A(u)=\Phi(u,0)\), \(B(v)=\Phi(0,v)\). By one use of the same defect palette,
\[
\Phi(u,v)=A(u)+B(v)+e(u,v)
\]
with \(e\) in a common palette. Each of \(A,B\) also has a common small additive-defect palette on its own cyclic group. Fixing base point \(z=0\) in the actual chord translation gives, for every genuine root \(x\),
\[
 f(x)=A'(x\bmod P_1)+B'(x^2\bmod P_2)+e_x ,
\]
where \(A',B'\) are fixed residue translates of the same two single-variable functions (up to constants) and \(e_x\) has a genuine \(n^{o(1)}\) palette. The two translated functions have the same small-defect property up to a fixed number of signed palette sums. This follows by evaluating \(A(u+c)-A(u)-A(c)\) and similarly on the other axis. On the full integer domain the function \(A'(t\bmod P_1)+B'(t^2\bmod P_2)\) has third additive finite differences in a common subpower palette: the signed underlying arguments sum to zero in the respective cyclic groups, and errors are at most a fixed number of additive defects. This is a near-polynomial conclusion, not a genuine bounded-complexity bracket chart yet.

There is also a true chord statement independent of the choice of one root. For actual roots \(x,y\) and \(h=x-y\ne0,v=x^2-y^2\), use the chord-translation identity at \(z=0\); it expresses \(f(x)-f(y)\) as \(A(h\bmod P_1)+B(v\bmod P_2)\) up to an offset and a common subpower palette. The actual score is
\[
 f(x)-f(y)=\frac{a}{4}\left(h^3+\frac{3v^2}{h}\right)+bv+ch .
\]
In the critical near-sixth model the true \(h\)'s are dense up to subpower loss in an interval of length \(O(M)\), from the all-grid raw energy bound. But one cannot freely vary \(v\) at a specified \(h\).

A possible next fixed-fold test is to upgrade (2) to a fixed near-unit amplitude using the physical section and its common chord palette, or to find a band-separated bank of top phases for which (2) already fails at one fixed large \(j\). Dense Freiman domains alone do not give affine extension. For example, with \(q\to\infty\), \(q=n^{o(1)}\), on the subset \(\{a\in[1,R]:a\bmod q\in\{0,1\}\}\), the lift \(a\mapsto a\bmod q\) preserves every fixed-order genuine additive relation eventually but is not affine even on its primitive horizontal lattice. This elementary example is not an actual cubic-score model. Merely classifying such abstract dense Freiman maps is not a proof of the desired fixed-order vertical word.
