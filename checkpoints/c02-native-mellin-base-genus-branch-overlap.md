# C02 checkpoint — native-Mellin potential fibre has explicit genus 4-k

**Issue:** #23
**Branch:** `research/c02-projected-fiber-energy`
**Status:** PROVED explicit branch-set/genus classification for the pair-sum quotient of the native-Mellin carrier. Scalar eighth remains OPEN on genus-2/3/4 exact-lift branches.

Main `notes/integrator-native-mellin-conic-elliptic-genus-split.md` reduces a rich native-Mellin ratio fibre to a bounded-degree correspondence between two smooth pair-score rows. This note makes the quotient geometry explicit.

For one depressed-cubic pair-score row

    X^3 + Y^3 + kappa (X+Y) = Lambda,

put s=X+Y. The native pair-potential coordinate is

    A_Lambda(s) = s^2 - 2 kappa + 2 Lambda/s
                = (s^3 - 2 kappa s + 2 Lambda)/s.

This is a degree-3 rational map P1_s -> P1_A.

Let M be the Mobius relation in one native-Mellin ratio fibre:

    A_LambdaMinus(t) = M(A_LambdaPlus(s)).

Let D_M be the normalization of this curve in P1_s x P1_t. Let k be the number of common branch values between the two degree-3 covers after transporting the plus-side branch set by M. On smooth live rows, away from the identical-cover degeneration,

    genus(D_M) = 4 - k.

The branch set is exactly

    B_Lambda = {infinity} union { a : (a+2 kappa)^3 = 27 Lambda^2 }.

Hence:

    k=0 -> genus 4
    k=1 -> genus 3
    k=2 -> genus 2
    k=3 -> genus 1.

The k=3 lane has **base quotient genus one**. This must not be confused with the genus of the full physical carrier in E_+ x E_-: pulling back the two degree-2 pair-swap covers can raise the genus. Main's bounded-isogeny payment applies only when the **full normalization** is genus one. Thus k=3 is only a necessary quotient condition for that lane, not an automatic payment.

For k=4 the transported branch sets are identical. The two degree-3 covers can then be isomorphic, the degree-9 fibre product is reducible, and the connected formula below does not apply. One graph component is the explicit common-cover/scaling relation; its full lift must be classified separately. No claim that the entire k=4 physical carrier is paid is made here.

## 1. Branch values

Differentiate:

    A'_Lambda(s) = 2(s^3-Lambda)/s^2.

On a smooth row Lambda != 0. Thus the three finite ramification points satisfy s^3=Lambda and are simple. At such a point

    A_Lambda(s) = 3s^2 - 2 kappa,

so the finite branch values satisfy

    (A+2 kappa)^3 = 27 Lambda^2.

At infinity, A_Lambda(s) ~ s^2, so infinity is the fourth simple branch point.

## 2. Connected degree-9 fibre product

If the two transported branch sets are not identical, the two degree-3 function fields cannot coincide, since equal fields have the same branch locus. Degree 3 is prime, so their intersection is the base field. Hence the fibre product is connected of degree 9 over the A-line. After clearing denominators it is a bidegree-(3,3) curve.

## 3. Riemann-Hurwitz

At an unmatched simple branch value, the ramified point of one cover pairs with the three unramified points of the other, contributing 3 to the ramification sum.

At a common simple branch value, ramified-ramified locally gives u^2=v^2, hence two normalized index-2 branches (contribution 2); ramified-unramified and unramified-ramified contribute one each. Total contribution: 4.

For k<=3 common branch values there are 8-2k unmatched values, so

    R = 3(8-2k) + 4k = 24 - 2k.

For a degree-9 cover of P1, Riemann-Hurwitz gives

    2g-2 = -18 + R = 6 - 2k,

hence genus(D_M)=4-k.

## 4. Scope

The physical pair-state row is a degree-2 cover of the pair-sum line, and the pair-potential depends only on s. Therefore any physical native-Mellin carrier maps with uniformly bounded degree to D_M.

This note does NOT claim that genus 2/3/4 alone gives a uniform subpower bound for integer points. It only replaces the vague 'genus >=2' residual by three explicit branch-mismatch types.

## 5. Successor

The exact-lift problem now has only three quotient cases: two aligned branch values (genus 2), one aligned value (genus 3), or no aligned values (genus 4). Any further saving must use this explicit branch mismatch together with the literal exact score translation h; a generic high-genus slogan is not sufficient.

No global STATUS.md / HANDOFF.md edit is made.