# Bounded-degree recipient curves in the actual neighbour D graph

This is a restricted local receiver, not the whole adjacency \(q^{5/6}\) spectral bound or a way to supply a second fresh mark. Work over any field of characteristic \(>3\), and consider the actual open graph on non-diagonal vertices \((r,s)\), \((t,u)\), with literal adjacency
\[
 c(r,t)=c(s,u),\qquad c(x,y)=Q(x,y)/(y-x),\quad
 Q(x,y)=x^2+xy+y^2+\kappa ,
\]
where \(t=r\) and \(u=s\) (and any extra physical cross aliases required in the application) are excluded. A raw recipient constrained to any one fixed bounded-degree plane curve has \(O_d(1)\) neighbours for any fixed source, **except at most one source per irreducible component**. The statement is also true for geometrically reducible reductions, treating their actual components; it does not assume that a supplied curve stays smooth.

The numerator on the recipient plane is
\[
 F_{r,s}(t,u)=(u-s)Q(r,t)-(t-r)Q(s,u).
\]
Its cubic part is \(tu(t-u)\), and its quadratic part is
\[
                 -s\,t^2+(r-s)\,tu+r\,u^2.                \tag{1}
\]
By Bézout, only identically vanishing components can give an unbounded recipient fibre.

* **Degree at least four:** no component of this degree divides the cubic.
* **Irreducible cubic:** if a component divides it, the normalized cubic is the whole \(F_{r,s}\), so (1) reads \(r,s\) uniquely.
* **Irreducible conic:** its leading quadratic \(C_2\) is proportional to one of \(u(t-u),t(t-u),tu\), the complement of the leading form \(L_1\in\{t,u,t-u\}\) of the other factor. With leading normalization, if \(F_{r,s}=C(t,u)(L_1+\lambda)\), its quadratic term is \(C_1 L_1+\lambda C_2\). The coefficient plane of (1) is \([tu]=[t^2]+[u^2]\). None of the three possible \(C_2\)'s lies in this plane in characteristic \(>3\). Thus \(\lambda\) and then \(r,s\) are uniquely determined. This coefficient argument even works when a given fixed conic factor is reducible.
* **Line with direction \(t=a\)** (or \(u=a\)): the coefficient of \(u^2\) in \(F_{r,s}(a,u)\) forces \(a=r\), and the entire would-be line is absent from the literal open graph because the required denominator \(t-r\) is zero. The horizontal case is symmetric.
* **Line of direction \(u=t-a\):** the literal identity is \(c(r,t)=c(s,t-a)\). Use the exact division \(c(r,t)=t+2r+(3r^2+\kappa)/(t-r)\). The constants give \(a=2(s-r)\). If the two rational tails both have poles, those poles must coincide, giving \(r=a+s\), hence \(r=s\), forbidden. One pole cannot equal no pole. If both tails are identically zero, \(r,s\) are distinct critical roots of \(3x^2+\kappa=0\); then \(r=-s\) and \(a=4s\) reads at most one source for this prescribed line. These are all possible line directions by the leading cubic.

These arguments may be applied over the algebraic closure. Nonrational exceptional vertices which do not occur physically are immaterial. In particular the receiver continues to apply to the reduction of a primitive integral curve even if it breaks into bounded-degree components in the measured field; do not import an identically zero specialization of an unnormalized equation. Vertical/horizontal component exclusions use the actual graph open and would not be valid for the cleared polynomial alone.

The graph is symmetric, since \(c(t,r)=-c(r,t)\). Consequently between two **supplied** bounded-degree raw curve stocks, removing \(O_d(1)\) exceptional raw types on each side makes the actual adjacency have both row and column degrees \(O_d(1)\), hence counting-measure operator norm \(O_d(1)\). A weight-aware bound uses the actual induced state marginal on each shore; the original complete four-root raw-atom cap is not automatically a two-slot projected atom cap. No assumption of such curve support, any exterior divisor budget, or a lower at the measured fresh prime is hidden in this receiver.

[Finite regression](../experiments/check_support_restricted_d_graph_curves.js) exhausts 984 actual source vertices and 216 normalized conic quotient cases over several primes, checks the genuine open line rule and 2,320 direct line evaluations. It is not a test of the original supplier of curves.

## Actual binary score contours

There is no exceptional source at all if the supplied native recipient curve is the true same-sign score contour \(f(t)+f(u)=S\). Its top homogeneous form \(t^3+u^3\) shares no linear factor with \(tu(t-u)\) in characteristic \(>3\). Thus any common positive-dimensional affine divisor is impossible, including when the same-sign cubic is reducible. For an opposite-sign contour \(f(t)-f(u)=S\) the only common leading direction could be \(t-u\). A line \(t-u=a\) cannot lie in that contour unless \(a=0\) and \(S=0\), by the quadratic coefficient after substitution; the literal non-diagonal raw graph excludes that line. A higher-degree common factor is impossible since the leading forms share just that one linear factor. Thus these actual contours also give a uniform \(O(1)\) literal D-neighbour bound.

In particular this applies for free on a genuine fixed native binary matching of same-sign scores \(S\bmod D\) at an actual factor \(p\mid D\), when the two vertices of the D graph are indeed the two original matching **binary pairs**. It does not say that an opposite-sign chord formed by one root of each matching pair has this fixed score. Nor does it give the condition at a different fresh \(q\nmid D\), unless its own true same-score constraint has been supplied on the same physical pairs. This distinction is needed when matching adjacency with a horizontal B09 denominator.
