# A shared cube class of the three physical readings

18 December 2026 UTC. **An absolute class-fibre bound and a
true two-word collision bound. No general energy closure.**

Let \(A\) be a stock of positive \(y\)-smooth integers at most \(T\),
\(y\le C(\log T)^{3/2}\). Take a true ordered word
\(a+b=c+d=s\) from \(A\), and put \(h=a-c\), \(k=b-c\).
We restrict to \(h k\ne0\); if either gap vanishes, the word is a
representational diagonal. No primitivity assumption is needed.

## 1. Exact synchronization within a single actual word

The three actual signed sum orientations have the positive or
signed physical scores \(s,h,k\), and the corresponding product
differences are \(hk,sk,sh\), respectively. For example, the
\(h\) orientation is \(a+(-c)=d+(-b)\), with product difference
\(bd-ac=sk\); the \(k\) orientation is \(b+(-c)=d+(-a)\),
with product difference \(ad-bc=sh\). Normalize by the square
of the corresponding score:
\[
 \kappa_s=hk/s^2,\qquad \kappa_h=sk/h^2,\qquad
 \kappa_k=sh/k^2 .
\]
Their product is \(1\). More strongly, \(\kappa_s,\kappa_h,
\kappa_k\) all have the same class \(C=[s h k]\) in
\(\mathbb Q^\times/(\mathbb Q^\times)^3\): for example
\(\kappa_h/\kappa_s=(s/h)^3\). The class is invariant under
common scaling of the four actual roots. The two exact readings
\((\kappa_s,\kappa_h)\) recover the signed ratios
\(h/s\) and \(k/s\), since \((h/s)^3=\kappa_s/\kappa_h\) and
\((h/s)(k/s)=\kappa_s\). This fixes a primitive word up to the
specified order. Compare the [fixed exact-value inverse](polylog-friable-energy-normalized-product-square-lock.md).

## 2. Uniform counting for a given class

For every fixed class \(C\), the number of actual words with this
class satisfies
\[
                         W_C\ll T^{2/3+o(1)}.                 \tag{1}
\]
In fact, for each fixed true \(a,b\) with \(a\ne b\), there are
only \(T^{o(1)}\) such completions. Write
\[
       g=(|h|,|k|)\mid |a-b|,\qquad h=g u,\quad k=g v.
\]
There are divisor-many \(g\), and \((|u|,|v|)=1\). The signed
product \(uv\) belongs to the now fixed class \(C/[s g^2]\).
Each rational cube class has a unique positive cubefree integer
representative (sign has no effect). A class realized by an
actual word has a representative of polynomial height. For
fixed \(a,b,g,C\) denote the representative for \(uv\) by \(J\).
Each prime power in \(J\) must belong in full to the cubefree
part of either \(u\) or \(v\), since they are coprime. Thus
\[
             u=A_1 U^3,\qquad v=B_1 V^3,\qquad A_1B_1=J
\]
with only \(T^{o(1)}\) choices of the positive coprime cubefree
coefficients \(A_1,B_1\). The variables \(U,V\) are signed and
coprime. They satisfy the literal nonzero equation
\[
            A_1 U^3-B_1 V^3=(a-b)/g .                       \tag{2}
\]
If \(B_1/A_1\) is not a rational cube, the binary cubic is
irreducible over \(\mathbb Q\). The uniform primitive Thue bound
of [Bombieri and Schmidt](https://doi.org/10.1007/BF01405092)
([correction](https://doi.org/10.1007/BF01389050)) gives at most
\(C_0\,3^{1+\omega(|(a-b)/g|)}=T^{o(1)}\) primitive integer
solutions, with an absolute constant, independent of the
varying coefficients. The sign of the right-hand side is
harmless for this odd form. If \(B_1/A_1\) is a rational cube,
coprimality and cubefreeness force \(A_1=B_1=1\). The
difference-of-cubes factorization, with \(U-V\ne0\) a signed
divisor of the right-hand side, leaves a nonzero quadratic
equation in \(V\) for each choice. This also costs \(T^{o(1)}\).
Recover \(c=a-h\) and \(d=s-c\) exactly. Finally, the stock has
size at most \(T^{1/3+o(1)}\); when \(a=b\) there are only
\(|A|^2\) pairs \((a,c)\) before \(d\) is forced. This proves
(1), including the exceptional repeated-root shore.

## 3. Actual collision of two independent words

For any stock of \(E_0\) of the proper actual words, the number
of ordered pairs of its words sharing a cube class is
\[
                  \sum_C W_C^2\ll E_0 T^{2/3+o(1)},           \tag{3}
\]
where \(W_C\) is restricted to that stock. At a near-target
energy size this saves a fixed power relative to \(E_0^2\).
Any menu of \(T^{1/12-\epsilon}\) classes also contributes
strictly below \(T^{3/4}\) by (1). These conclusions do not use
an independent residue completion.

Synchronization in Section 1 is between **orientations of the
same physical word**. It does not supply (or give a lower bound
for) synchronization between distinct words. In particular,
arithmetic relations between differences of three product
readings at one common sum must not be identified with equality
of their cube classes. A use of (3) in the full energy still
needs a genuine receiver which imposes the class relation on
different actual words.
