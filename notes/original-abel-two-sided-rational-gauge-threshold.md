# A sharp two-sided rational-degree test on the literal cross-shore Abel trace

**Unrestricted cubic eighth moment OPEN.** The lower forecast here can see the *entire upper native abscissa* through an independently chosen rational response, not just a bit or an extra raw slot. There is a strict complexity threshold, and at the threshold one must remove an exact tautological re-expression. An arbitrary numerical decoder obtained by taking a branch of a quadratic inverse is **not** a rational function of the trace.

Let \(X=N_E/s,Y=N_F/s\) be the unabbreviated, unshifted observations of two actual four-root shores at common nonzero \(s\) and
\[
 t(X,Y)=2(X+Y)(XY-1)/(X-Y)^2 .
\]
Write \(U_s,W=\sum U_s\le n^4,T=\sum U_s^2,L=M^{o(1)}\) as in the [native count](https://github.com/Su-long-ai/math/blob/b898810de271206d6ad8100341f088ae38428164/notes/original-separated-cm-squareclass-fifth-power.md). Keep \(X,Y\notin\{0,1,-1\}\) and \(X\ne Y\); removing those cases costs \(O(Ln^4)\) for nonzero-gap shores, by the [fixed actual \((s,N)\) receiver](https://github.com/Su-long-ai/math/blob/070ec7d2b561bce9a48c559677b7e19469543c47/notes/support-unary-curvature-fixed-cm.md). The zero-gap/zero-score branches retain their previously separated budgets.

Let \(r=r(F)\) be any one of \(b\) colours of the actual lower shore; in particular \(b\le n\) for one specified physical fifth root. Independently for each upper shore and colour choose any one-variable rational map \(G_{E,r}(t)\) of degree between fixed \(a\ge1\) and \(d\). Independently for each lower shore choose a rational map \(H_F(X)\) of degree at most fixed \(m\), constants allowed. Compare *projective* values
\[
             G_{E,r(F)}(t(X_E,Y_F))=H_F(X_E).
\]
The coefficients may even be arbitrary complex numbers. Reception means exact equality after evaluating, not agreement at an inferred prime.

**Theorem.** For \(m\le 2a\), apart from the tautological pairs
\[
          H_F(Z)\ \equiv\ G_{E,r(F)}(t(Z,Y_F))
                 \qquad\text{as rational functions of a free variable }Z,
\]
the number of matches is at most
\[
 L\,O_{d,m}\bigl(W^{1/K}T^{1-1/K}+bW\bigr)
\]
for some constant \(K=K(d,m)\). If \(m<2a\) there are no such tautological pairs on the live chart. At \(m=2a\) they necessarily have \(\deg G=a\) and are the literal postcomposition by that same rational map. For a subpower menu of templates and \(b\le n\), covering a positive fraction of genuine stock by **nontautological** matches would give \(T\le Ln^5\): solve \(T\ll LJ(W^{1/K}T^{1-1/K}+bW)\) with \(J=n^{o(1)}\). This is not a proof that this stock is covered. In particular \(G(t)=t,\ H_F(Z)=t(Z,Y_F)\) gives nothing useful.

**An elementary bidegree fact.** On \(\mathbb P^1_X\times\mathbb P^1_Y\) the coprime bihomogeneous numerator and denominator of \(t\) have bidegree \((2,2)\): they are \(2(X_1Y_0+Y_1X_0)(X_1Y_1-X_0Y_0)\) and \((X_1Y_0-Y_1X_0)^2\). The rational map \((X,Y)\mapsto(X,t)\) contracts no curve. Any contracted curve would be vertical; \(t(x,Y)\) is degree two at every ordinary \(x\) (double pole at \(Y=x\)), and remains nonconstant even at \(x=0,\pm1,\infty\), where it simplifies to \(-2/Y,\ 2(Y+1)/(Y-1),\ -2(Y-1)/(Y+1),\ 2Y\), respectively. Consequently, for any rational \(R(X,T_0)\) of bidegree \((u,e)\),
\[
          \operatorname{bideg}R(X,t(X,Y))=(u+2e,\,2e).
\]
Indeed insert the two forms into a coprime pair defining \(R\). A common curve after substitution would map into the finite base locus of the original pair, contrary to the noncontraction just checked. Isolated common points do not remove divisorial degree. For a fixed live \(Y_F\), \(G(t(Z,Y_F))\) has exact degree \(2\deg G\).

**Uniform bound on common upper neighbours for many lower rows of the same colour.** Fix one level/colour, and first restrict to distinct \(X\)'s among upper and distinct \(Y\)'s among lower; restoring raw multiplicities later costs \(L^{O(1)}\). Take \(K\) candidate lower rows \(j\) with distinct \(y_j\), with gauges \(h_j(z)=H_{F_j}(z)\). Write \(t_j(z)=t(z,y_j)\). As rational functions of \(z\) these are distinct, since their double poles are at distinct \(y_j\). In the function field \(\mathbb C(z)\), form the homogeneous linear interpolation system for one rational map of degree at most \(d\) in the indeterminate \(T_0\):
\[
 P(t_j(z))-h_j(z)Q(t_j(z))=0,\qquad \deg P,\deg Q\le d .
\]
For constant \(\infty\) use the homogeneous version, multiplying \(P\) and \(Q\) by the denominator and numerator of \(h_j\), respectively. Upon clearing each row, its \(2d+2\) coefficients are polynomials in \(z\) of degrees at most \(2d+m\). For every true common upper neighbour \(x\), plugging the actual coefficients of \(G_{E,r}\) into this system at \(z=x\) yields a nonzero vector, including projective pole equalities. Thus if any maximal minor is nonzero over the function field there are at most \((2d+2)(2d+m)\) such \(x\)'s.

In the alternative, a nonzero kernel vector can be taken with its coefficients polynomials in \(z\) of degree at most \(D_0=(2d+2)(2d+m)\), by choosing a maximal independent minor and solving for one free variable. There is one special case to separate: if there are more than \(2d\) lower rows with constant gauge \(\infty\), a common upper neighbour is impossible (a degree-\(d\) map has at most \(d\) poles and \(t(x,\cdot)\) has degree two). Otherwise discard these at bounded cost in \(K\); then \(Q\not\equiv0\), since \(P\) alone cannot vanish at more than \(d\) different \(t_j\)'s. Cancel common factors to obtain \(R(z,T_0)\) of bidegree \((u,e)\), \(u\le D_0,\ e\le d\). At most \(d\) further \(j\)'s were base values of the uncancelled map in \(T_0\). For every other \(j\) one has
\[
        R(z,t(z,y_j))\equiv h_j(z).
\]
If the polynomial pair after removing common factors is constant, use its reduced degree-zero representative; it obeys the same alternatives.

The last equality at sufficiently many distinct \(y_j\)'s implies \(u+2e\le m\). Here is the uniformity: the composition has a coprime bihomogeneous pair of degrees \((u+2e,2e)\) by the bidegree fact. Except for \(O_{d,m}(1)\) specializations of \(Y\), its degree in \(z\) is exactly \(u+2e\): take the nonzero homogeneous binary resultant in \(z\), of \(Y\)-degree at most \(4e(u+2e)\). In degree zero there is nothing to show. Pick \(K\) larger than these fixed bounds plus \(10(d+m+1)\); no unspecified arithmetic availability is being assumed.

Finally, at any common upper neighbour \(x\), \(R(x,T_0)\) has degree at most \(e\), possibly dropping after specialization. Its two polynomial components cannot both be identically zero in \(T_0\) at the same \(x\), since that would give a vertical common factor. For a bounded number of \(t_j(x)\)'s there may be a common base value; discard those (at most \(2e\) lower \(y_j\)'s) and the previously discarded rows. For the others \(R(x,t_j(x))=h_j(x)=G_{E,r}(t_j(x))\); more than \(d+e\) distinct inputs survive because \(t(x,\cdot)\) has degree two. Equal rational maps follow, so \(e\ge a\). For \(m<2a\) this contradicts \(u+2e\le m\). At \(m=2a\), it forces \(u=0,e=a\). Then \(R\) is an actual fixed rational map of \(T_0\) alone and \(G_{E,r}=R\). Each retained lower row has \(h_j(z)\equiv R(t(z,y_j))\). Thus these edges are tautological and no common upper neighbour in the nontautological graph remains. This argument never assumes that arbitrary row predictors interpolate globally; a genuine nonzero minor gives the finite alternative.

**Counting with the original weights.** Partition a genuine list by copy index within \((s,N)\), giving at most \(L\) colours to ensure distinct abscissae, separately on each side. This changes the following bounds by at most \(L^{O(1)}\). For one \(s,r\), write \(U=U_s\), \(V=U_{s,r}\). Counting \(K\)-element lower subsets of each upper neighbourhood with the preceding \(O_{d,m}(1)\) codegree bound gives by convexity
\[
 I_{s,r}\ll_{d,m}L(VU^{1-1/K}+U).
\]
Sum \(V\) over colours to recover exactly \(U_s\), and use \(\sum_s U_s^{2-1/K}\le W^{1/K}T^{1-1/K}\). This proves the theorem without replacing the physical dictionaries by independent points in a finite field.

**Sharpness of the cutoff.** At \(m=2a+1\) the choice \(G_{E,r}(t)=X_Et^a,\ H_F(Z)=Z\,t(Z,Y_F)^a\) matches every ordinary pair and is not a tautological edge in the defined sense: the right-hand function differs from \(X_E t(Z,Y_F)^a\). This real example explains why allowing a second rational degree without examining its dependence can turn a claimed forecast into merely reevaluating the measured observable. Nor can rational gauges be replaced by arbitrary algebraic branches: \(\tau(x,y)\) itself has a two-valued algebraic inverse in \(y\).

[Exact checks](https://github.com/Su-long-ai/math/blob/4df4eff8ed501ddc2e2aa78f774fa1cbfdb5719e/experiments/original-abel-two-sided-rational-predictor.py) verify the rational deck involution, all four exceptional slices, eight bidegree tests and interpolation minors at true cubic shores. They are regressions, not an excess construction.
