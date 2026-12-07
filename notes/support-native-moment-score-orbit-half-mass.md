# A half-mass gate for total-degree-five native moment surfaces

**Unrestricted scalar eighth moment OPEN.** On a true unthinned exact-\(C\) roster with original weights invariant under the two independent swaps inside its positive and negative pairs, a single actual polynomial \(P(G,s,q)\) of total degree at most five can capture at most half the row weight plus \(Ln\). This includes the first genuinely unpriced-looking double-boundary quartics and quintics from the [two-boundary theorem](https://github.com/Su-long-ai/math/blob/a9cc358957c493316bf8a93ec77f85353fa81401/checkpoints/original-native-two-boundary-moment-surfaces.md), using the actual native coordinates of the four swaps. It is an exclusion of a **majority single carrier**. It neither supplies a carrier, bounds the sum of two arbitrarily different surface fits, nor assumes symmetry after selecting a \(G\)-cell, an assigned prime or a signed mask.

Use the original actual coordinates \((a,b;c,d)\) with
\[
 C=f(a)+f(b)-f(c)-f(d)\ne0,\quad G=f(a)-f(c),\quad
 s=a+b-c-d,\quad q=a^2+b^2-c^2-d^2,\quad f(x)=x^3+\kappa x .
\]
Each physical swap leaves \(C,s,q\) unchanged. Its orbit of four actual scores has the form \(G_1,C-G_1,G_2,C-G_2\), where \(G_1=f(a)-f(c)\) and \(G_2=f(a)-f(d)\). Work away from \(0,C,C/2\) and from score aliases on either physical pair. The exact score values \(0,C\) have the usual private cut, while \(C/2\) pays both nonzero binary scores; a fixed cubic can have only boundedly many nondiagonal same-score pairs (its divided difference is positive definite apart from its fixed constant). All these true exceptional rows cost \(Ln\) per \(C\). After this cut the four scores are distinct.

The forecast may be real, since bounded-degree evaluation minors give a nonzero rational polynomial in the same total degree vanishing on all its actual fitted points; it may contain extra points, harmless for the upper. Work over \(\mathbf Q\) thereafter. Factor the rational polynomial. Every factor of total degree at most three is paid by the [two-cancellation-boundary theorem](https://github.com/Su-long-ai/math/blob/a9cc358957c493316bf8a93ec77f85353fa81401/checkpoints/original-native-two-boundary-moment-surfaces.md): after allowable exact \(G\)-factor deletion it cannot contain the critical quartic on both boundaries. There is at most one remaining irreducible factor \(F\) of total degree four or five. If one boundary is good for \(F\), pay it by the same theorem. In the genuine remaining case both boundary equations contain the quartic \(K=s^4+3q^2+4\kappa s^2-4Cs\).

## 1. Three real hits would give the whole orbit, off a paid exact curve

Let \(g=G-C/2\) and regard \(F\) as a polynomial in \(g\) over \(\mathbf Q[s,q]\). Its content depending on \(s,q\) alone is paid; we can thus assume it is primitive irreducible over \(\mathbf Q(s,q)\), if it depends on \(g\). If \(F(g,s,q)\) and \(F(-g,s,q)\) are not associates, their nonzero resultant in \(g\) pays all moment points where a *reflection pair* hits; leading-coefficient exceptions are another paid exact moment curve. Any three of the four true native scores include a reflection pair.

If the two polynomials are associates, \(F\) is even or odd in \(g\): compare twice under the reflection and use primitivity. An odd \(F\) is divisible by \(g\), excluded. For an even \(F\) three hits imply all four. Since the total degree is at most five, an even \(F\) with four distinct roots has degree exactly four in \(G\). It remains to rule out a component dominating the literal \((s,q)\)-plane on which all four hit.

## 2. The four true scores would force two incompatible poles

Let \(U=f(a)-f(b),\ V=f(c)-f(d),\ X=U^2,\ Y=V^2\) and \(p_i=G_i(C-G_i)\). The four distinct roots imply, after dividing by the leading score coefficient \(a_4(s,q)\),
\[
    F/a_4=(G^2-CG+p_1)(G^2-CG+p_2).
\]
Hence its \(G^2\) and constant coefficients read \(X+Y\) and \(p_1p_2\), via
\[
     2(p_1+p_2)=C^2-X-Y,\qquad
     16p_1p_2=(X-Y)^2-2C^2(X+Y)+C^4.                            \tag{1}
\]
The numerator of the normalized \(G^2\)-coefficient has total degree at most three. The constant coefficient is \(F(0,s,q)=\lambda(s,q)K\) with \(\deg\lambda\le1\), so its degree in \(q\) is also at most three. Over \(k_0=\mathbf Q(s,q)\), at the place \(h=q/s\to\infty\) with \(s\) fixed, \(X+Y\) and \(p_1p_2\) therefore have pole order at most three. By (1), each of \(X,Y\), even if individually only algebraic, has pole order at most three in the extended valuation normalized by \(\operatorname{ord}(h)=-1\).

On a component dominating \((s,q)\), put \(A=a+b,\ C_0=C-\kappa s\). The [true moment fibre](https://github.com/Su-long-ai/math/blob/15cd6f2de6aa27c42df338a39ad1537f954b6563/notes/support-moment-elliptic-and-low-quadric.md) gives
\[
\begin{gathered}
 N=cd=\frac{h-s}{2}A+\frac{s^2}{3}-\frac{C_0}{3s},\qquad
 P_+=ab=N+sA-\frac{s^2+q}{2},\qquad
 \Delta=-h^2+\frac{4C_0}{3s}-\frac{s^2}{3},\\
 X=\big((A-h-s)^2+\Delta\big)(A^2-P_++\kappa)^2,\qquad
 Y=\big((A-h)^2+\Delta\big)((A-s)^2-N+\kappa)^2 .                 \tag{2}
\end{gathered}
\]
In particular \(X+Y\) is polynomial of degree six in \(A\) with leading coefficient two. Since \(X+Y\in k_0\), \(A\) is algebraic over \(k_0\); we allow fractional valuations and **do not assume \(A\) rational on the supplied surface**.

At any extension of \(h=\infty\), if \(A\) has pole order \(r>1\), both squared scores have leading term \(A^6\), impossible. If \(0<r<1\), the \(-h^2\) in \(\Delta\) cancels the initial square and the leading term in both is \(-h^3A^3/2\), of pole order \(3+3r>3\). If \(r=1\) write \(A=\alpha h+o(h)\) with \(\alpha\ne0\) in the residue field. The \(h^6\) coefficient in both (2) is \(\alpha^3(\alpha-2)(\alpha-\tfrac12)^2\), so \(\alpha=2\) or \(\tfrac12\). For \(A=2h+B\) with \(B\) of positive pole order less than one, the leading term is \(18h^5B\), again too large. For \(A=h/2+B\) with \(B\) of positive pole order less than one, it is \(-3h^4B^2/16\), also too large. If \(B\) is bounded and has residue \(b_0\), the two respective leading coefficient pairs of order five or four are
\[
          18(b_0-s),\ 18b_0;\qquad
   -\tfrac34(b_0/2+s/4)^2,\ -\tfrac34(b_0/2-3s/4)^2.
\]
Neither pair can vanish simultaneously. Thus \(A\) has no pole at the place; denote its residue by \(a_0\).

For bounded \(A\) the order-three coefficients of \(X\) and \(Y\) are respectively \((s-a_0)^3/2\) and \(-a_0^3/2\). Since by (1) the product \(p_1p_2\) and the sum \(X+Y\) have pole order at most three, the coefficient of order six in \((X-Y)^2\) vanishes. Thus
\[
   (s-a_0)^3+a_0^3=0,\qquad
   a_0=s(3\pm\sqrt{-3})/6 .
\]
Such residues are **permitted a priori** in the extension; the contradiction is not a false real-branch assumption. At either value the order-three coefficient of \(X+Y\) is \(-a_0^3=\mp\sqrt{-3}\,s^3/9\), which cannot be the Laurent coefficient of the true rational function \(X+Y\in\mathbf Q(s,q)\) at this place. This rules out a dominant component.

The simultaneous whole-orbit locus is defined by bounded-degree original equations, obtained by evaluating \(F\) on the four literal scores of the same row. Its projection closure has bounded degree and dimension at most one by the preceding argument (eliminate in the actual raw equation). These moment-plane curves have the [already proved \(Ln\) price](https://github.com/Su-long-ai/math/blob/2a829c8481747371bba51dad74a2f907aa8af811/checkpoints/original-native-late-moment-plane-curves.md). Thus outside only \(Ln\) actual rows at fixed \(C\), no orbit has three surviving hits. The weight is constant on each of the four swaps by assumption, giving the claimed half-mass bound. If the forecast is allowed to depend on the complete old opposite source, the identical argument for each source gives at most \(T/2+Ln^5\) on the original symmetric target weights; it does not create independence of any later masks.

[Exact regression](../experiments/check_support_native_moment_score_orbit.py) checks all four true scores and the Laurent cancellation coefficients, including the nonreal residue obstruction.
