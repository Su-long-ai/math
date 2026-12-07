# All bounded-degree rational graphs after five true roots

**Unrestricted scalar eighth moment OPEN.** Extend the [actual moment-plane receiver](https://github.com/Su-long-ai/math/blob/2a829c8481747371bba51dad74a2f907aa8af811/checkpoints/original-native-late-moment-plane-curves.md) from degree at most two to every fixed degree, for a graph in either orientation. The graph may be chosen *after reading the complete original opposite row and one actual target root*, independently at every such prefix; no modelling of an unassigned new prime is involved.

Let \(m_C\) be the original weighted multiplicity of the exact cubic level, \(T=\sum_Cm_C^2\), and \(n=|A|\). At most \(J\) such graphs per prefix hits at most
\[
       L_D\left(J n^5+\sqrt J\,n^{5/2}\sqrt T\right),\qquad
       L_D=M^{o_D(1)}.                                                \tag{A}
\]
This allows any nonnegative original row weights bounded by one, and dominated edge weights or masks. In the reverse orientation \(s=\mathcal R(q)\) the bound is pointwise \(L_D J\) per five-root prefix, outside the already paid fixed-head exceptions, so the second term of (A) is unnecessary. The sole forward exception consists of actual flex planes \(c+d=\text{constant}\); they are paid in the mixed term using the *original opposite weights*. The result also allows lines that are vertical in either chosen orientation. It does not apply to arbitrary implicit curves depending jointly on all five roots and does not produce a graph supplier.

## 1. Exact two-moment fibres and the head identity

For private true roots \((a,b;c,d)\), write \(C=f(a)+f(b)-f(c)-f(d)\ne0,\ s=a+b-c-d,\ q=a^2+b^2-c^2-d^2\), with \(f(z)=z^3+\kappa z\) as in the main note. The theorem uses graphs in these actual centered moment coordinates. For a general fixed cubic, one may first make the usual fixed affine normalization. If forecasts were already given in original integral coordinates, forward graphs carry over under the triangular moment change; for reverse polynomial graphs the same proof uses the original \(q\) as the parameter (see §3). Set \(A_+=a+b\), \(Z_+=a-b\), \(B_-=c+d\), \(Z_-=c-d\). The [two-conic calculation](https://github.com/Su-long-ai/math/blob/15cd6f2de6aa27c42df338a39ad1537f954b6563/notes/support-moment-elliptic-and-low-quadric.md) gives
\[
 \begin{split}
 K&=3q^2+s^4+4\kappa s^2-4Cs
   =12(a-c)(a-d)(b-c)(b-d)\ne0,\\
 3\big(sZ_+-(sA_+-q-s^2)\big)
  \big(sZ_++(sA_+-q-s^2)\big)&=-K \qquad(s\ne0).
 \end{split}
\]
Thus fixed \(C,s,q\) has at most \(L\) true rows: the two integer divisor factors determine \(A_+,Z_+\); then \(B_-=A_+-s\) and \(Z_-^2=A_+^2-B_-^2+Z_+^2-2q\). If \(s=0\), then \(q\ne0\), \(3qA_+=2C\), \(A_+=B_-\) and \(Z_+^2-Z_-^2=2q\), so the same estimate follows from another nonzero difference of squares.

Read one true target head \(a\). Define
\[
 B(s)=2[C-f(a)-f(s-a)],\qquad D_a(s,q)=s^2-2as+q .
\]
The literal identities are
\[
             D_a=2(b-c)(b-d)\ne0,\qquad B=3(c+d)D_a.                  \tag{1}
\]
As in the main note, except for at most \(L\) actual \(a\)'s at fixed \(C\), \(B\) is irreducible over \(\mathbf Q\). Indeed a rational root of the monic part of \(B\) is integral and gives \(f(a)+f(h)=C\); the nonzero divisor factor \(a+h\) leaves a quadratic. These exceptional true heads cost \(Ln\) rows per opposite source: choose \(b\), then a fixed nonzero binary score gives \(L\) choices \((c,d)\); the possible zero complement for at most three \(b\)'s costs \(O(n)\). The already paid zero level and repeated raw roots are kept outside the theorem. If \(D_a\) has only \(L_D\) values at a good head, it likewise gives only \(L_D\) true target rows, by factoring \(D_a/2\) and using the nonconstant cubic in \(h=s-a\) in (1), as in the main note.

## 2. Denominators and forward polynomial graphs

A bounded-degree real graph with rational-function numerator/denominator degrees at most \(D\) can be rationalized on its actual integer points with coefficient height \(M^{O_D(1)}\): take a rational null vector of the evaluation matrix \(P(x)-yQ(x)=0\), using bounded-rank integer minors. A nonzero vector has \(Q\ne0\) if there are more than \(D\) distinct inputs. If there are at most \(D\), the original graph uses only one output per input, and the exact fibre bound already pays all hits. Any zero of the new \(Q\) occurs at one of at most \(D\) inputs, also paid by the original graph's fixed output; cancel common factors and clear rational denominators on the rest. All resulting fixed-degree factors, quotients and nonzero resultants have polynomial height. The same argument gives plain polynomial interpolation if the original query asks for a polynomial graph.

If the reduced denominator \(Q\) is nonconstant, integrality forces the nonzero integer \(Q(x)\) to divide \(P(x)\), and hence their fixed nonzero (integer) resultant. There are \(L_D\) candidate integer inputs \(x\), independent of which true row carries the label. This applies in both orientations \(x=s\) and \(x=q\).

Now let \(q=P(s)\) be a rational-coefficient polynomial and write \(D(s)=P(s)+s^2-2as\), not identically zero on any true hit. If \(D,B\) are coprime, (1) and the nonzero resultant give \(L_D\) values of the nonzero \(D_a\) (clear the fixed denominators), so we are done per prefix. Otherwise, by irreducibility, \(D=B R\) in \(\mathbf Q[s]\). On the actual hit \(B\ne0\), thus
\[
                            3(c+d)R(s)=1.                           \tag{2}
\]
A nonconstant \(R=U/d\in\mathbf Q[s]\) with \(U\) integral and \(d\ne0\) requires \(U(s)\mid d\); each divisor gives at most \(\deg R\) values. The exact two-moment fibre pays them. A constant \(R\ne0\) leaves exactly the true \(c+d=1/(3R)\). Conversely, for every genuine nonzero integer flex value \(c+d=h\), the graph \(q=2as-s^2+B(s)/(3h)\) is a genuine forward cubic, so this exception cannot just be erased as a formal polynomial degeneracy.

## 3. The reverse polynomial graph has no flex

Let \(s=P(q)\), and put \(D(q)=P(q)^2-2aP(q)+q\) and \(J_0(q)=B(P(q))\). By (1), \(J_0(q)=3(c+d)D(q)\). If the two polynomials share a root \(q_i\), \(s_i=P(q_i)\) is a root of the genuine irreducible cubic \(B\), and \(q_i=2a s_i-s_i^2\). Thus \(q_i\) belongs to the cubic field \(\mathbf Q(s_i)\) and is not rational (otherwise \(s_i\) satisfies a quadratic). It has degree three over \(\mathbf Q\), and all possible shared roots are exactly its three conjugates. At these roots \(B'(s_i)\ne0\); if \(P'(q_i)=0\) then \(D'(q_i)=1\), and otherwise \(J_0'(q_i)\ne0\). The common polynomial factor \(H\) is therefore the same irreducible cubic at exponent one. In the coprime case take \(H=1\).

At a true rational \(q\), remove \(H\) without zeros and write \(D_1=D/H,\ J_1=J_0/H\). These are coprime, and \(J_1(q)=3(c+d)D_1(q)\). The degree of \(D\) is \(2\deg P\) for nonconstant \(P\), and one otherwise. As it cannot equal the degree three of \(H\), \(D_1\) is always nonconstant. The same bounded-height nonzero resultant implies the cleared integer \(D_1(q)\) takes only \(L_D\) values (a fixed denominator may be absorbed in its numerator divisor condition). Nonconstancy gives \(L_D\) possible \(q\), proving the stronger pointwise bound.

More explicitly, under raw normalization \(x'=\alpha x+\beta\), a reverse polynomial graph originally expressed with parameter \(u=q_{\rm raw}\) has \(s'=\alpha P(u)\) and \(q'=\alpha^2u+2\beta s'\). Now \(D=(s')^2-2(a'-\beta)s'+\alpha^2u\). The common roots still read \(u\) as a rational quadratic in a root of the irreducible cubic \(B(s')\); if \((s')'=0\) as a derivative in \(u\), the derivative of \(D\) is \(\alpha^2\). The same degree and resultant proof applies. Nonpolynomial rational graphs need only the integer denominator proof in their actual given coordinates.

## 4. The flex has the old global square-root price even for full-source adaptivity

For every signed ordinary sum \(h\ne0\), set \(R_h=\{(c,d):c+d=h\}\) on the actual target roles and let \(N_{K,h}\) count true \(((c,d),b)\) with \(f(c)+f(d)-f(b)=K\). In the notation of the [actual matching second moment](https://github.com/Su-long-ai/math/blob/6d0c765fe685b6e3675e3262051502d94148b4cd/notes/support-anchored-true-matching-second-moment.md), \(\sum r_h\le n^2,\ \max r_h\le n\), and fixed pair score on each \(h\ne0\) has at most two lifts. Hence
\[
        \sum_{K,h\ne0}N_{K,h}^2\le L n^3,\qquad
        U_K=\left(\sum_{h\ne0}N_{K,h}^2\right)^{1/2}.
\]
Here \(K=f(a)-C\) with the chosen signs. Even after the entire original source \(E\) and \(a\) have been read, any \(J\) distinct flex choices contribute at most \(\sqrt J\,U_{f(a)-C}\) unweighted target mass, independent of \(E\). Thus the sum over the old source still contributes at most \(m_C\sqrt J\sum_aU_{f(a)-C}\), with no assumption about how the choices vary between sources. Cauchy against \(m_C\) and Minkowski over the true \(n\) heads give \(L\sqrt J\,n^{5/2}\sqrt T\). The zero sum would cancel two signed roots and is already in the original nonprivate/zero-complement ledger; it also cannot satisfy (2). All nonflex hits cost \(L_D Jn^5\) by the per-prefix upper, and the finite exceptional heads at each true \(C\) are included. This proves (A) with the same original weights.

For \(T\ge n^{5+\delta}\), \(J\le n^{\delta-\eta}\) with \(0<\eta<\delta\), and fixed polynomial ambient height, the hit fraction is power-small. This is an actual original-mass exclusion for rational-graph forecasts, not a conditional statement about the completed residue law.

[Exact deterministic regression](../experiments/check_support_five_root_actual_moment_graphs.py) exercises the true identities, the actual forward cubic flex, and reverse graphs whose raw resultant really has the shared irreducible cubic.
