# A01 × A04 — derivative-refined congruence lanes isolate genuine prime-power ramification

Status: **PROVED physical inverse.**  This continues A04's
\`a04-commensurate-quotient-root-lane.md\`.

A04 reduces the quotient-commensurate rich-fan branch to a fixed modulus
\[
D\ge n^{1-o(1)}
\]
and a cubic score residue
\[
P(x)\equiv c\pmod D
\]
containing \(n^{1-o(1)}\) actual roots.

The old cubic lane pitch only used degree three and therefore saw
\(D^{1/3}\).  Away from finitely many fixed bad primes, a cubic critical
point is only **quadratically ramified**.  Retaining the derivative gcd
upgrades the lane and forces the good-prime part of \(D\) below \(n^2\).

Let
\[
P(X)=aX^3+bX^2+c_1X+d,\qquad a\ne0.
\]
Put
\[
\Delta_1=b^2-3ac_1.
\]
Call a prime \(\ell\) **good** when
\[
\ell\nmid 6a\Delta_1.
\tag{1}
\]
All remaining primes form a fixed finite set depending only on \(P\).

## 1. Local good-prime lemma

Fix a good prime \(\ell\), an exponent \(e\ge1\), and a residue
\[
P(x)\equiv C\pmod{\ell^e}.
\]
For a solution \(x\), put
\[
d_x=\min(e,v_\ell(P'(x))).
\]
Then, after fixing \(d_x=d\), all solutions are contained in \(O_P(1)\)
residue classes modulo
\[
\boxed{
\ell^{q(e,d)},
\qquad
q(e,d)=\max\!\left(\left\lceil\frac e2\right\rceil,e-d\right).
}
\tag{2}
\]

### Simple branch

If
\[
P'(x)\not\equiv0\pmod\ell,
\]
then \(d=0\).  Every solution modulo \(\ell\) is simple and has a unique
Hensel lift modulo \(\ell^e\).  There are at most three initial roots.
Thus the solutions occupy \(O_P(1)\) classes modulo \(\ell^e\), which is
(2).

### Critical branch

Because \(\ell\nmid\Delta_1\), the roots of \(P'\) modulo \(\ell\) are
simple.  Fix one critical residue and let \(\alpha\) be its unique Hensel
lift with
\[
P'(\alpha)\equiv0\pmod{\ell^e}.
\]
Write
\[
x=\alpha+u.
\]
The exact cubic Taylor expansion is
\[
\boxed{
P(\alpha+u)-P(\alpha)
=
u^2\left(\frac{P''(\alpha)}2+a u\right).
}
\tag{3}
\]
Since the critical point is simple,
\[
P''(\alpha)/2
\]
is an \(\ell\)-adic unit.

If
\[
C-P(\alpha)\equiv0\pmod{\ell^e},
\]
then (3) forces
\[
v_\ell(u)\ge\lceil e/2\rceil.
\]
All solutions lie in one class modulo \(\ell^{\lceil e/2\rceil}\).
Also \(d_x\ge\lceil e/2\rceil\), so this is exactly the scale in (2).

Otherwise let
\[
m=v_\ell(C-P(\alpha))<e.
\]
Equation (3) forces
\[
m=2r,\qquad v_\ell(u)=r<e/2.
\]
After writing \(u=\ell^r v\), the remaining unit equation has nonzero
derivative in \(v\), hence at most two Hensel branches modulo
\(\ell^{e-2r}\).  Therefore \(u\), and hence \(x\), lies in at most two
classes modulo
\[
\ell^{e-r}.
\]
On this branch
\[
d_x=r,
\]
so
\[
e-r=e-d_x\ge\lceil e/2\rceil.
\]
Again this is (2).

This proves the local lemma.

## 2. Global derivative-refined lane

Factor
\[
D=D_{\rm good}D_{\rm bad},
\]
where \(D_{\rm bad}\) is supported on the fixed bad-prime set (1).

Fix a divisor
\[
g_{\rm good}\mid D_{\rm good}
\]
and restrict to roots satisfying
\[
\gcd(D_{\rm good},P'(x))=g_{\rm good}.
\]
Write
\[
D_{\rm good}=\prod_{\ell^e\Vert D_{\rm good}}\ell^e,
\qquad
g_{\rm good}=\prod\ell^{d_\ell}.
\]
Define
\[
\boxed{
Q_{\rm good}(D,g)
=
\prod_{\ell^e\Vert D_{\rm good}}
\ell^{\max(\lceil e/2\rceil,e-d_\ell)}.
}
\tag{4}
\]

For the fixed bad primes retain the repository's existing cubic pitch
\[
Q_{0,\rm bad}(D_{\rm bad})
=
\prod_{\ell^e\Vert D_{\rm bad}}
\ell^{\max(0,\lceil(e-v_\ell(a))/3\rceil)}.
\tag{5}
\]
Set
\[
\boxed{
Q_\ast(D,g)
=
Q_{\rm good}(D,g)\,
Q_{0,\rm bad}(D_{\rm bad}).
}
\tag{6}
\]

By the local lemma, the old bad-prime cubic lane theorem, and CRT, the roots
of one score congruence
\[
P(x)\equiv C\pmod D
\]
with fixed \(g_{\rm good}\) occupy only
\[
M^{o(1)}
\]
residue classes modulo \(Q_\ast(D,g)\).

Two immediate inequalities are
\[
\boxed{
Q_\ast(D,g)
\ge
\frac{D_{\rm good}}{g_{\rm good}},
}
\tag{7}
\]
and
\[
\boxed{
Q_\ast(D,g)
\ge
D_{\rm good}^{1/2}.
}
\tag{8}
\]

## 3. Dense commensurate fan forces a large derivative gcd

A04's commensurate fan produces one score residue modulo \(D\) containing
\[
n^{1-o(1)}
\]
actual roots, with
\[
M=n^{2+o(1)}.
\]
There are only \(M^{o(1)}\) possible divisors
\[
g_{\rm good}=\gcd(D_{\rm good},P'(x)).
\]
Pigeonhole one fixed \(g_{\rm good}\) on a subfamily still of size
\[
n^{1-o(1)}.
\]

One of the \(M^{o(1)}\) lanes modulo \(Q_\ast(D,g)\) then contains
\(n^{1-o(1)}\) roots.  A physical interval of length \(M\) contains at most
\[
1+\frac{M}{Q_\ast(D,g)}
\]
integers in one such lane.  Hence
\[
\boxed{
Q_\ast(D,g)\le n^{1+o(1)}.
}
\tag{9}
\]

Using (7),
\[
\boxed{
g_{\rm good}
\ge
\frac{D_{\rm good}}{n^{1+o(1)}}.
}
\tag{10}
\]

So any good-prime modulus substantially larger than \(n\) must reappear in
the physical derivative of almost all roots in the dense lane.

## 4. The derivative congruence itself forces \(g_{\rm good}\le n\)

Every prime dividing \(g_{\rm good}\) is good.  Hence the quadratic
polynomial
\[
P'(X)=3aX^2+2bX+c_1
\]
has nonzero discriminant modulo that prime.  Its roots are simple, and each
root modulo \(\ell\) lifts uniquely to every \(\ell^d\).

Therefore
\[
P'(x)\equiv0\pmod{g_{\rm good}}
\]
occupies only
\[
2^{\omega(g_{\rm good})}=M^{o(1)}
\]
residue classes modulo \(g_{\rm good}\).

Our \(n^{1-o(1)}\) selected roots all satisfy this congruence.  Pigeonholing
again, one class modulo \(g_{\rm good}\) contains \(n^{1-o(1)}\) physical
roots.  Thus
\[
n^{1-o(1)}
\ll
1+\frac{M}{g_{\rm good}},
\]
and
\[
\boxed{
g_{\rm good}\le n^{1+o(1)}.
}
\tag{11}
\]

Combining (10)--(11),
\[
\boxed{
D_{\rm good}\le n^{2+o(1)}.
}
\tag{12}
\]

This is the main new restriction.

## 5. Genuine ramification consequence

Suppose the fixed common quotient divisor satisfies, for some fixed
\(\varepsilon>0\),
\[
D\ge n^{2+\varepsilon}.
\]
Then (12) forces
\[
\boxed{
D_{\rm bad}\ge n^{\varepsilon-o(1)}.
}
\tag{13}
\]

The bad-prime set is fixed and finite.  Therefore one fixed prime
\[
\ell\mid 6a(b^2-3ac_1)
\]
must occur in \(D\) to a power whose size is
\[
\ell^e\ge n^{c_P\varepsilon-o(1)}.
\tag{14}
\]

Thus every genuinely super-\(n^2\) commensurate quotient modulus is forced
into a **fixed-prime high-power ramification sector**.

This is precisely the sector where the repository's prime-power
root-progression / derivative-critical machinery should be applied.

## 6. What remains

The theorem does not pay the moderate range
\[
n^{1-o(1)}\le D\le n^{2+o(1)}.
\]
That range is real and includes squarefree-like common quotient divisors.

What is closed is the unstructured large-\(D\) alternative: no modulus
larger than \(n^{2+\varepsilon}\) can survive on generic good primes.
Any such excess must concentrate polynomially on the finite ramification
prime set of the fixed cubic.
