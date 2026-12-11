# Two genuine shifts pay the entire mixed-band cubic moment in mean

This is an unconditional averaged upper on **original scalar octets that use at least two actual bands**, not a claim for any preassigned two shifts or for the same-band contribution of an arbitrary sparse alphabet.

Let $S$ be any set of $m$ genuine integer parameters. Use the four different band labels $(\alpha_b,\beta_b)=(1,4),(1,-4),(2,1),(2,-1)$, and raw values
\[
 x_b(s)=\alpha_b(t+s)+\beta_b h,\qquad s\in S.
\]
Here $t,h$ are independent uniform integers from any two intervals of length $H\ge1$, and $f(x)=x^3+\kappa x$ is fixed. Count ordered labelled octets of exact original scalar score equality with at least two different band labels present. If the bands are disjoint these are actual cross-band records with unique labels; otherwise the statement counts the designated physical labels and can be used for any fixed choice of band per root. Then
\[
 \mathbb E_{t,h}T^{\mathrm{mix}}_8
 \ll L\left(m^4+\frac{m^7}{H}+\frac{m^8}{H^{3/2}}\right).
\]
Here $L$ may absorb an arbitrarily small power of polynomial height. In particular actual random shifts of scale $H\asymp m^2$ give fifth-scale mixed contribution, and a fixed-power larger mixed contribution occurs on only a power-small fraction of those true shifts. The bound does not assume additive structure of $S$.

## 1. Generic absolute irreducibility of the actual two-shift curve

Fix the eight band labels and slot signs in advance. Let $\ell_i(t,h)=\alpha_i t+\beta_i h$. The exact equation at the given true base choices $\mathbf s$ is
\[
 P_{\mathbf s}(t,h)=\sum_i\varepsilon_i f(\ell_i(t,h)+\alpha_i s_i)=0.
\]
There are only finitely many fixed label patterns. The homogeneous cubic part is independent of $\mathbf s$: it is the sum of the four $\ell_b^3$ weighted by the signed band counts. The four cubes are linearly independent by the Vandermonde determinant for their distinct slopes. Thus either this top form is nonzero, or each band's signed count cancels. In the second case the degree-two part is generically nonzero, a linear combination of the actual $\ell_b^2$ with independently variable coefficients from the $s_i$.

Here is a direct reason the generic plane curve is geometrically smooth in its natural degree. Treat the eight base values as independent parameters. The linear change from $\mathbf s$ to $\mathbf x=\ell(t,h)+\alpha\mathbf s$ on the total affine space identifies the total equation with $X\times\mathbb A^2$, where $X=\{\sum_i\varepsilon_i f(x_i)=0\}\subset\mathbb A^8$. Its affine singular locus is finite because $f'(x_i)=0$ for every $i$. Its projective closure is smooth at infinity by the diagonal Fermat leading form. It is geometrically irreducible: otherwise the projective components would meet in a positive-dimensional singular set. Projection of the total equation onto $\mathbf s$ is dominant, since the generic $(t,h)$ polynomial is nonconstant and has complex zeros. Its generic fibre misses the dimension-at-most-two total singular locus. Localization of the regular total coordinate rings on that fibre gives regular local rings, hence smoothness over the perfect characteristic-zero parameter field (see [Stacks, Tag 0B8X](https://stacks.math.columbia.edu/tag/0B8X)).

At infinity in the cubic case, for every root of the fixed top binary cubic the homogenizing-coordinate derivative is
\[
                    3\sum_i\varepsilon_i\alpha_i s_i \ell_i(t,h)^2 .
\]
This is not identically zero in the independent parameters at that root: at least one $\ell_i$ is nonzero at every projective point because two distinct bands are active. There are finitely many infinity roots, so all their singularities disappear generically. In the degree-two case the top binary quadratic is generically square-free: the active band squares include two independent linear forms squared, and the linear parameter map can specialize to a sum of those two squares. This handles its own infinity points. Hence the generic projective plane curve is smooth, and is geometrically irreducible by Bézout (two components would meet). This justifies use of the ordinary degree-specific plane-curve estimates; the degenerate leading degree is not hidden.

Consequently a nonzero discriminant polynomial of bounded degree in the eight base variables detects all bad cases at the relevant degree. In the balanced degree-two case it also vanishes when the homogeneous quadratic disappears. Its actual zero grid on $S^8$ has $O(m^7)$ points. Any one nonzero bad bivariate polynomial has $O(H)$ integer zeros in the sampling box by the elementary grid bound. On good tuples use the coefficient-uniform [Bombieri–Pila bound, Thm. 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf#page=17), namely $O_\epsilon(H^{1/d+\epsilon})$ on a geometrically irreducible curve of degree $d=2,3$. Divide both by $H^2$. The resulting contributions are $Lm^7/H$ and at most $Lm^8/H^{3/2}$ respectively. Identically zero polynomials require a separate exact count.

## 2. Identically zero polynomials are counted on actual base roots

The signed count is balanced at every active band. Vanishing of the quadratic coefficient says that the four signed first base moments, weighted by the nonzero $\alpha_b$, annihilate the four band-square forms. Any at most three of these squares are independent (Vandermonde again). Thus with two or three active bands every band's first moments balance.

For two active bands the degree-one coefficient uses two independent linear forms, so each band's true second moments balance as well. Each band holds at most three positive and as many negative slots. When a band has three positive slots the other band is a singleton whose raw values already match, so the constant equation forces the first band's third moments to agree too. Newton's identities now identify the true base multisets separately in both bands. With three active bands the sizes are $(2,1,1)$ on each shore; the two singleton moments cancel and the sole remaining second-moment condition gives the same multiset conclusion. The lower-degree fixed term of $f$ causes no new constraint or exception.

With all four bands active each has exactly one plus and one minus. The quadratic equations put their signed first-moment differences into one genuine one-dimensional linear subspace, since any three band squares are independent. Choose the four actual positive base roots and write their differences as $\lambda v_b$ for a fixed nonzero real vector $v$. The coefficient of $t$ in the degree-one relation is a quadratic in $\lambda$ with nonzero leading coefficient $-3\sum_b\alpha_b^3v_b^2$. Thus there are at most two exact real choices for $\lambda$, and the four negative roots are thereby determined. Across all mixed patterns the identically zero contribution is $O(m^4)$ before any probability. The excluded one-band pattern does not satisfy the generic two-direction claim: its curve is a polynomial of only one linear shift and may split into parallel lines. No bound on that arbitrary sparse translated single-band moment is asserted.

## 3. What the one-band remainder reduces to (pure cubes)

For eight roots from a single translated raw band, fix seven true base choices and write $A_1,A_2,A_3$ for their signed raw moments, keeping the sign of the eighth root positive by a simultaneous sign reversal. With base coordinate $u$ last and actual translated shift $a$, the original equation is
\[
 3a^2(A_1+u)+3a(A_2+u^2)+A_3+u^3=0 .
\]
Put $x=a+u$, $y=A_1-a$, $P=A_1^2+A_2$, and $Q=2A_1^3+3A_1A_2+A_3$. It becomes the actual integer plane cubic
\[
                              x^3+y^3-3Py+Q=0 .
\]
The quadratic-in-$a$ discriminant, in $w=A_1+u$, is $-3w^4+18P w^2-12Qw+9P^2$. Its binary quartic invariant $I$ is zero and $J=11664(Q^2-4P^3)$. Thus the nonsingular remainder is a special varying $j=0$ genus-one family with extra actual coordinate restrictions. Having $j=0$ does not itself give a uniform subpower bound on its integral points. That is precisely the missing seven-anchor contribution to the full one-band mean at $H\asymp m^2$.

The singular part is already payable. When $Q^2=4P^3$, write $P=r^2,Q=2r^3$ for a signed integer $r$. If $r\ne0$ then $x^3=-(y-r)^2(y+2r)$. Apart from $x=0$ the coprime factors outside $3r$ force $y-r=d u_0^3$ and $y+2r=d' v_0^3$ with a divisor-small menu of cubefree classes supported on $3r$. For each, $d'v_0^3-du_0^3=3r\ne0$ is a split divisor equation if the coefficient ratio is a rational cube, and otherwise an integral norm equation in a degree-three pure cubic field after clearing a polynomial-height coefficient. Counting ideal divisors of the nonzero norm and polynomial-height generators by units gives $L$ true solutions uniformly: the degree is fixed and nontrivial unit heights have a uniform positive lower bound in bounded degree. The same count covers the two roots with $x=0$ separately. For $r=0$ the equation is $x=-y$, hence the three original signed base moments all vanish. The sparse weighted discrete [moment curve bound](https://annals.math.princeton.edu/2016/184-2/p07) and interpolation down to eighth power give $Lm^4$ such genuine tuples. Thus the singular seven-anchor charts cost at most $L(m^4+m^7/H)$ in the mean. No inference about nonsingular Mordell–Weil ranks is used.
